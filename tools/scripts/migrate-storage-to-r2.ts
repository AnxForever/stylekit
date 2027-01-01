// Run in the web app's working directory. Default mode only lists metadata.
// No Auth or database writes and no overwrites/deletes in either object store.
import { randomUUID } from "node:crypto";
import { link, lstat, mkdir, readFile, readdir, realpath, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { GetObjectCommand, ListObjectsV2Command, type ListObjectsV2CommandOutput } from "@aws-sdk/client-s3";
import { createClient } from "@supabase/supabase-js";
import { mediaId, readReceipt, receiptPath, type ImageReceipt } from "../../lib/storage/media-index";
import { MAX_MEDIA_BYTES, migrateImage, type SourceImage } from "../../lib/storage/media-migration";
import { legacyMediaSource, MEDIA_BASE, SUPABASE_ORIGIN } from "../../lib/storage/media-url";
import { getR2Client, getR2Config, putR2Object } from "../../lib/storage/r2";

const flags = process.argv.slice(2);
const apply = flags.includes("--apply");
const bucket = getR2Config()?.bucket;
const types: Record<string, string> = { ".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp", ".gif": "gif" };
const mime = (key: string) => "image/" + types[path.extname(key)];
const stats = { migrated: 0, verified: 0, failed: 0, deferred: 0, sourceBytes: 0, thumbnailBytes: 0 };
class QuotaExceeded extends Error {}

async function supabaseFiles() {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "") !== SUPABASE_ORIGIN) throw new Error();
  const sb = createClient(SUPABASE_ORIGIN, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const files: SourceImage[] = [];
  for (const name of ["avatars", "support-acknowledgments"]) {
    const access = await sb.storage.getBucket(name);
    if (access.error || access.data?.public !== true) throw new Error();
    const storage = sb.storage.from(name);
    async function list(prefix: string) {
      for (let offset = 0; ; offset += 100) {
        const { data, error } = await storage.list(prefix, {
          offset, limit: 100, sortBy: { column: "name", order: "asc" },
        });
        if (error || !data) throw new Error();
        for (const item of data) {
          if (!item.id) {
            if (!prefix && /^(?:[a-f0-9-]{36}|acknowledgments)$/.test(item.name)) await list(item.name + "/");
            continue;
          }
          const ref = "supabase/" + name + "/" + prefix + item.name;
          if (!legacyMediaSource(ref)) continue;
          const { size, mimetype, eTag } = item.metadata ?? {};
          if (typeof size !== "number" || mimetype !== mime(ref) || !eTag || !/^"?[a-f0-9]{32}"?$/.test(eTag)) {
            throw new Error();
          }
          files.push({ ref, size, mime: mimetype, etag: eTag });
        }
        if (data.length < 100) break;
      }
    }
    await list("");
  }
  return files;
}

async function existingFiles() {
  const files: SourceImage[] = [];
  for (const dir of ["support", "support/receipts", "support/acknowledgments", "support/thank-you"]) {
    const folder = path.resolve("public", dir);
    if (await realpath(folder).catch(() => null) !== folder) continue;
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      const ref = "local/" + dir + "/" + entry.name;
      if (!entry.isFile() || !legacyMediaSource(ref)) continue;
      const { size } = await lstat(path.join(folder, entry.name));
      files.push({ ref, size, mime: mime(ref) });
    }
  }
  let token: string | undefined;
  do {
    const page: ListObjectsV2CommandOutput = await getR2Client().send(new ListObjectsV2Command({
      Bucket: bucket, Prefix: "avatars/", ContinuationToken: token,
    }));
    for (const entry of page.Contents ?? []) {
      const ref = "r2/" + entry.Key;
      if (legacyMediaSource(ref)) files.push({ ref, size: entry.Size!, mime: mime(ref) });
    }
    token = page.NextContinuationToken;
  } while (token);
  return files;
}

async function getR2(key: string) {
  const result = await getR2Client().send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  if (!result.Body || !result.ContentLength || result.ContentLength > MAX_MEDIA_BYTES) throw new Error();
  return Buffer.from(await result.Body.transformToByteArray());
}

async function getImage(url: string) {
  const response = await fetch(url, {
    redirect: "error", signal: AbortSignal.timeout(30_000),
    headers: { "User-Agent": "Mozilla/5.0 (compatible; StyleKit-Media/1.0)", Referer: "https://www.stylekit.top/" },
  });
  if (response.status === 402 && url.startsWith(SUPABASE_ORIGIN + "/")) throw new QuotaExceeded();
  if (response.status !== 200 || !response.body || response.headers.get("content-type")?.split(";")[0] !== mime(url)) {
    throw new Error();
  }
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = response.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_MEDIA_BYTES) {
      await reader.cancel();
      throw new Error();
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks);
}

async function publish(ref: string, receipt: ImageReceipt) {
  const target = receiptPath(ref);
  const temp = target + "." + randomUUID();
  await writeFile(temp, JSON.stringify(receipt), { mode: 0o600, flag: "wx" });
  try {
    // Never replace a prior receipt, even on concurrent runs.
    await link(temp, target);
  } finally {
    await unlink(temp);
  }
}

async function run() {
  if (!bucket || getR2Config()?.publicBaseUrl + "/" !== MEDIA_BASE) throw new Error();
  if (flags.some(f => !["--apply", "--supabase-only", "--existing-only"].includes(f) &&
    !/^--inventory=[a-f0-9]{64}$/.test(f))) throw new Error();
  if (flags.includes("--existing-only") && flags.includes("--supabase-only")) throw new Error();
  const files = [
    ...flags.includes("--supabase-only") ? [] : await existingFiles(),
    ...flags.includes("--existing-only") ? [] : await supabaseFiles(),
  ];
  files.sort((a, b) => a.ref < b.ref ? -1 : a.ref > b.ref ? 1 : 0);
  const inventory = mediaId(JSON.stringify(files));
  const summary = Object.fromEntries(["local/support", "r2/avatars", "supabase/avatars", "supabase/support-acknowledgments"]
    .map(group => [group, files.filter(f => f.ref.startsWith(group + "/")).length]));
  console.log(JSON.stringify({ apply, inventory, summary }));
  if (flags.some(f => f.startsWith("--inventory=") && f !== "--inventory=" + inventory)) throw new Error();
  if (!apply || !files.length) return;
  const directory = path.dirname(receiptPath(""));
  for (const dir of [path.dirname(directory), directory]) {
    await mkdir(dir, { mode: 0o700 }).catch((err) => { if (err.code !== "EEXIST") throw err; });
    if (await realpath(dir) !== dir || !(await lstat(dir)).isDirectory()) throw new Error();
  }
  for (const [index, file] of files.entries()) {
    const { ref } = file;
    let step = "receipt";
    try {
      const result = await migrateImage(file, {
        load: () => readReceipt(ref).catch((err) => { if (err.code === "ENOENT") return null; throw err; }),
        async readSource() {
          step = "source";
          if (ref.startsWith("r2/")) return getR2(ref.slice(3));
          if (ref.startsWith("local/")) {
            const local = path.resolve("public", ref.slice(6));
            if (await realpath(local) !== local) throw new Error();
            return readFile(local);
          }
          return getImage(legacyMediaSource(ref)!);
        },
        async readR2(key) {
          step = "verify-r2";
          const body = await getR2(key);
          if (key.endsWith(".thumb.webp")) stats.thumbnailBytes += body.length;
          return body;
        },
        readPublic(key) {
          step = "verify-cdn";
          return getImage(MEDIA_BASE + key);
        },
        async create(key, body, contentType) {
          step = "create";
          await putR2Object({ key, body, contentType, onlyIfAbsent: true, cacheControl: "public, max-age=31536000, immutable" });
        },
        publish(receipt) {
          step = "publish";
          return publish(ref, receipt);
        },
      });
      stats[result]++;
      stats.sourceBytes += file.size;
    } catch (error) {
      if (error instanceof QuotaExceeded) {
        stats.deferred = files.length - index;
        break;
      }
      console.error("Image migration failed at", step);
      stats.failed++;
    }
  }
  console.log(JSON.stringify(stats));
  if (stats.failed || stats.deferred) process.exitCode = stats.failed ? 1 : 2;
}

run().catch(() => {
  console.error("Migration stopped. Check configuration, permissions and inventory.");
  process.exitCode = 1;
});
