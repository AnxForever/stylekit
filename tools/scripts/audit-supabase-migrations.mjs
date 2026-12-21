/**
 * Compares `lib/supabase/migrations/*.sql` with the live Supabase schema and
 * with `supabase_migrations.schema_migrations`.
 *
 * Usage:
 *   node tools/scripts/audit-supabase-migrations.mjs
 *   node tools/scripts/audit-supabase-migrations.mjs --backfill
 *
 * Reads SUPABASE_ACCESS_TOKEN and SUPABASE_PROJECT_REF from the environment or
 * from `.env.local`. `--backfill` prints the history backfill SQL instead of
 * running it; the version scheme is documented in AGENTS.md.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "lib/supabase/migrations";
const VERSION_PREFIX = "2026122107";
// Objects a later migration or manual change replaced on purpose. They stay
// absent; review this list when the live schema changes.
const SUPERSEDED = new Map([
  [
    "003_user_binding.sql",
    new Set([
      "indexes:user_favorites_session_slug",
      "indexes:idx_comments_user",
      "policies:user_favorites.users can read own favorites",
      "policies:user_favorites.users can insert own favorites",
      "policies:user_favorites.users can delete own favorites",
    ]),
  ],
]);
const IDENT = /(?:"([^"]+)"|([a-z_][a-z0-9_$]*))/;

function loadEnv() {
  const env = { ...process.env };
  for (const file of [".env.local", ".env"]) {
    let text = "";
    try {
      text = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    for (const line of text.split(/\r?\n/)) {
      const eq = line.indexOf("=");
      if (eq <= 0 || line.startsWith("#")) continue;
      const key = line.slice(0, eq).trim();
      if (env[key]) continue;
      env[key] = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    }
  }
  return env;
}

async function query(env, sql) {
  const response = await fetch(
    `https://api.supabase.com/v1/projects/${env.SUPABASE_PROJECT_REF}/database/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.SUPABASE_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: sql }),
    },
  );
  const text = await response.text();
  if (!response.ok) throw new Error(`Supabase query failed (${response.status}): ${text.slice(0, 300)}`);
  return JSON.parse(text);
}

const CATALOG_SQL = `select json_build_object(
  'tables', (select json_agg(table_name) from information_schema.tables where table_schema='public' and table_type='BASE TABLE'),
  'views', (select json_agg(table_name) from information_schema.views where table_schema='public'),
  'functions', (select json_agg(p.proname) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname in ('public','private')),
  'indexes', (select json_agg(indexname) from pg_indexes where schemaname='public'),
  'policies', (select json_agg(tablename||'.'||policyname) from pg_policies where schemaname='public'),
  'types', (select json_agg(t.typname) from pg_type t join pg_namespace n on n.oid=t.typnamespace where n.nspname='public' and t.typtype in ('e','c','d')),
  'triggers', (select json_agg(event_object_table||'.'||trigger_name) from information_schema.triggers where trigger_schema='public'),
  'columns', (select json_agg(table_name||'.'||column_name) from information_schema.columns where table_schema='public')
) as catalog`;

function splitStatements(sql) {
  const statements = [];
  let buffer = "";
  let dollar = null;
  let quote = null;
  for (let i = 0; i < sql.length; i += 1) {
    const char = sql[i];
    if (dollar) {
      if (sql.startsWith(dollar, i)) {
        buffer += dollar;
        i += dollar.length - 1;
        dollar = null;
      } else buffer += char;
      continue;
    }
    if (quote) {
      buffer += char;
      if (char === quote) {
        if (sql[i + 1] === quote) {
          buffer += quote;
          i += 1;
        } else quote = null;
      }
      continue;
    }
    if (char === "'" || char === '"') {
      quote = char;
      buffer += char;
      continue;
    }
    if (char === "$") {
      const match = /^\$[A-Za-z_0-9]*\$/.exec(sql.slice(i));
      if (match) {
        dollar = match[0];
        buffer += dollar;
        i += dollar.length - 1;
        continue;
      }
    }
    if (sql.startsWith("--", i)) {
      const end = sql.indexOf("\n", i);
      i = end < 0 ? sql.length : end;
      continue;
    }
    if (char === ";") {
      statements.push(buffer.trim());
      buffer = "";
      continue;
    }
    buffer += char;
  }
  if (buffer.trim()) statements.push(buffer.trim());
  return statements.filter(Boolean);
}

function nameOf(match, first, second) {
  return (match[first] ?? match[second]).toLowerCase();
}

function parseMigration(sql) {
  const adds = [];
  const drops = [];
  for (const statement of splitStatements(sql)) {
    const s = statement.replace(/\s+/g, " ").trim().toLowerCase();
    const rule = (pattern, kind, mapper) => {
      const match = pattern.exec(s);
      if (match) adds.push([kind, mapper(match)]);
      return Boolean(match);
    };
    if (rule(new RegExp(`^create table (?:if not exists )?(?:public\\.)?${IDENT.source}`), "tables", (m) => nameOf(m, 1, 2))) continue;
    if (rule(new RegExp(`^create (?:unique )?index (?:if not exists )?(?:public\\.)?${IDENT.source}`), "indexes", (m) => nameOf(m, 1, 2))) continue;
    if (rule(new RegExp(`^create (?:or replace )?function (?:public\\.|private\\.)?${IDENT.source}`), "functions", (m) => nameOf(m, 1, 2))) continue;
    if (rule(new RegExp(`^create (?:or replace )?view (?:public\\.)?${IDENT.source}`), "views", (m) => nameOf(m, 1, 2))) continue;
    if (rule(new RegExp(`^create type (?:public\\.)?${IDENT.source}`), "types", (m) => nameOf(m, 1, 2))) continue;
    const policy = new RegExp(`^create policy (?:badge-free )?${IDENT.source} on (?:public\\.)?${IDENT.source}`).exec(s);
    if (policy) {
      adds.push(["policies", `${(policy[3] ?? policy[4]).toLowerCase()}.${(policy[1] ?? policy[2]).toLowerCase()}`]);
      continue;
    }
    const trigger = new RegExp(`^create trigger ${IDENT.source} .* on (?:public\\.)?${IDENT.source}`).exec(s);
    if (trigger) {
      adds.push(["triggers", `${(trigger[3] ?? trigger[4]).toLowerCase()}.${(trigger[1] ?? trigger[2]).toLowerCase()}`]);
      continue;
    }
    const addColumn = new RegExp(
      `^alter table (?:only )?(?:public\\.)?${IDENT.source} add (?:column )?(?:if not exists )?${IDENT.source}`,
    ).exec(s);
    if (addColumn && !/\badd (constraint|primary|foreign|unique|check|exclude)\b/.test(s)) {
      adds.push(["columns", `${(addColumn[1] ?? addColumn[2]).toLowerCase()}.${(addColumn[3] ?? addColumn[4]).toLowerCase()}`]);
      continue;
    }
    const dropColumn = new RegExp(
      `^alter table (?:only )?(?:public\\.)?${IDENT.source} drop (?:column )?(?:if exists )?${IDENT.source}`,
    ).exec(s);
    if (dropColumn) {
      drops.push(["columns", `${(dropColumn[1] ?? dropColumn[2]).toLowerCase()}.${(dropColumn[3] ?? dropColumn[4]).toLowerCase()}`]);
      continue;
    }
    const dropPolicy = new RegExp(`^drop policy (?:if exists )?${IDENT.source} on (?:public\\.)?${IDENT.source}`).exec(s);
    if (dropPolicy) {
      drops.push(["policies", `${(dropPolicy[3] ?? dropPolicy[4]).toLowerCase()}.${(dropPolicy[1] ?? dropPolicy[2]).toLowerCase()}`]);
      continue;
    }
    const dropTrigger = new RegExp(`^drop trigger (?:if exists )?${IDENT.source} on (?:public\\.)?${IDENT.source}`).exec(s);
    if (dropTrigger) {
      drops.push(["triggers", `${(dropTrigger[3] ?? dropTrigger[4]).toLowerCase()}.${(dropTrigger[1] ?? dropTrigger[2]).toLowerCase()}`]);
      continue;
    }
    const dropOther = new RegExp(`^drop (table|index|view|type|function) (?:if exists )?(?:public\\.)?${IDENT.source}`).exec(s);
    if (dropOther) {
      const kind = { table: "tables", index: "indexes", view: "views", type: "types", function: "functions" }[dropOther[1]];
      drops.push([kind, nameOf(dropOther, 2, 3)]);
    }
  }
  return { adds, drops };
}

function backfillVersion(file) {
  const number = Number.parseInt(file.split("_")[0], 10);
  return `${VERSION_PREFIX}${String(number).padStart(4, "0")}`;
}

async function main() {
  const env = loadEnv();
  if (!env.SUPABASE_ACCESS_TOKEN || !env.SUPABASE_PROJECT_REF) {
    console.error("SUPABASE_ACCESS_TOKEN and SUPABASE_PROJECT_REF are required (.env.local).");
    process.exitCode = 2;
    return;
  }

  const files = readdirSync(ROOT)
    .filter((name) => name.endsWith(".sql"))
    .sort((a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10));
  const [catalogRow] = await query(env, CATALOG_SQL);
  const live = Object.fromEntries(
    Object.entries(catalogRow.catalog).map(([kind, values]) => [kind, new Set((values ?? []).map((value) => value.toLowerCase()))]),
  );

  const required = {};
  const declared = new Map();
  for (const file of files) {
    const { adds, drops } = parseMigration(readFileSync(join(ROOT, file), "utf8"));
    for (const [kind, key] of adds) (required[kind] ??= new Set()).add(key);
    for (const [kind, key] of drops) required[kind]?.delete(key);
    declared.set(file, adds);
  }

  const missingByFile = new Map();
  const supersededByFile = new Map();
  for (const file of files) {
    const absent = declared
      .get(file)
      .filter(([kind, key]) => required[kind]?.has(key) && !live[kind]?.has(key))
      .map(([kind, key]) => `${kind}:${key}`);
    const expectedAbsent = SUPERSEDED.get(file) ?? new Set();
    const superseded = absent.filter((item) => expectedAbsent.has(item));
    const missing = absent.filter((item) => !expectedAbsent.has(item));
    if (superseded.length) supersededByFile.set(file, superseded);
    if (missing.length) missingByFile.set(file, missing);
  }

  console.log(`files=${files.length} clean=${files.length - missingByFile.size} with-missing=${missingByFile.size}`);
  for (const [file, missing] of missingByFile) {
    console.log(`${file} missing ${missing.length}: ${missing.slice(0, 8).join(", ")}${missing.length > 8 ? ", …" : ""}`);
  }
  for (const [file, items] of supersededByFile) {
    console.log(`${file} superseded ${items.length}: ${items.join(", ")}`);
  }

  const history = await query(env, "select version, name from supabase_migrations.schema_migrations order by version");
  const recorded = new Set(history.map((row) => row.name.replace(/^\d+_/, "")));
  const pending = files
    .map((file) => file.slice(0, -4))
    .filter((name) => !recorded.has(name.replace(/^\d+_/, "")));
  console.log(`history=${history.length} unrecorded=${pending.length}${pending.length ? `: ${pending.slice(0, 6).join(", ")}${pending.length > 6 ? ", …" : ""}` : ""}`);

  if (process.argv.includes("--backfill") && pending.length) {
    const rows = pending
      .filter((name) => !missingByFile.has(`${name}.sql`))
      .map((name) => `('${backfillVersion(name)}', '${name}', 'stylekit-audit')`);
    console.log("\n-- history backfill (review before applying)");
    if (!rows.length) console.log("-- nothing clean to backfill");
    else {
      console.log("insert into supabase_migrations.schema_migrations (version, name, created_by) values");
      console.log(`${rows.join(",\n")}\non conflict (version) do nothing;`);
    }
  }

  if (missingByFile.size) process.exitCode = 1;
}

await main();
