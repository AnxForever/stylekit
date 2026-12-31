// Style Linter - checks real user code against a style's forbidden/required rules.
//
// Why this exists: StyleKit ships precise per-style constraints (forbidden classes,
// required component classes), but nothing ever validated real code against them.
// AI assistants could read the rules yet had no way to verify their own output.
//
// Two rule sources are merged (measured: 0 hard conflicts between them, 12/15 styles
// carry complementary entries):
//   - lib/styles/lint-rules.ts  curated, 15 styles, hand-written reasons
//   - StyleTokens.forbidden     generated, all registered styles
//
// Merge strategy differs per rule kind, deliberately:
//   forbidden -> union      (bans are complementary; more coverage is safer)
//   required  -> curated wins (both sources describe the SAME requirement in
//                different notations, so unioning would demand both spellings)
//
// Design constraint: prefer a false negative over a false positive. A linter that
// cries wolf gets ignored by both humans and models, which is worse than one that
// occasionally stays quiet.

import { getStyleLintRules } from "./lint-rules";
import { getStyleTokens } from "./tokens-registry";
import type { StyleTokens } from "./tokens";
import { getStyleRecipes } from "../recipes/registry";
import { mergeRecipeClasses, recipeColorSlot } from "../recipes/renderer";
import type { ComponentRecipe } from "../recipes/types";

export type StyleLintSeverity = "error" | "warning";
export type StyleLintRuleSource = "curated" | "tokens";
/**
 * A component id that can carry a required-class contract.
 *
 * button/card/input are the long-standing three; every other recipe id
 * (nav, badge, heading, style-specific components) is equally valid. The type
 * stays a string alias so callers can pass recipe ids without a closed union.
 */
export type StyleLintComponent = string;

export interface StyleLintViolation {
  /** Class exactly as written in the source, variants included (e.g. "dark:shadow-lg"). */
  className: string;
  /** Class with variant prefixes stripped (e.g. "shadow-lg"). Opacity is kept. */
  baseClassName: string;
  /** 1-indexed line in the input code. */
  line: number;
  severity: StyleLintSeverity;
  source: StyleLintRuleSource;
  rule: "forbidden-class" | "forbidden-pattern";
  reason: string;
  /** Concrete replacement suggestion, when one can be derived. */
  fix?: string;
}

export interface StyleLintMissingRequired {
  component: StyleLintComponent;
  /** Individual classes that the style requires but the code never uses. */
  missing: string[];
  source: StyleLintRuleSource;
}

export interface StyleLintReport {
  slug: string;
  /** True only for a conclusive pass of the requested static checks. */
  ok: boolean;
  status: "pass" | "fail" | "inconclusive";
  coverage: { classAttributes: number; dynamicAttributes: number; requiredScope: "file" };
  warnings: string[];
  violations: StyleLintViolation[];
  missingRequired: StyleLintMissingRequired[];
  /** How many class tokens were extracted and checked. */
  checkedClasses: number;
  /** Which rule sources contributed. Empty means the slug has no rules at all. */
  ruleSources: StyleLintRuleSource[];
}

export interface StyleLintOptions {
  /**
   * Components to check for missing required classes. Defaults to none, because
   * a snippet is rarely expected to contain every component of the style.
   */
  checkRequired?: StyleLintComponent[];
  /** Fail missing required classes. Defaults to false for existing callers. */
  strict?: boolean;
  /**
   * Label echoed back as `report.slug`. Only needed by `lintCodeWithRules`,
   * where no slug was looked up; `lintStyleCode` sets it from its own argument.
   */
  slug?: string;
}

/** A class token plus where it came from. */
interface ExtractedClass {
  raw: string;
  line: number;
}

const CLASS_ATTR_RE = /\b(?:className|class)\s*=\s*/g;

/**
 * Pulls Tailwind class tokens out of source code.
 *
 * Only looks inside `className=` / `class=` values, and only at string literals
 * within them. That deliberately skips anything not statically knowable
 * (`className={styles.foo}`, interpolations) rather than guessing.
 *
 * Handles: plain strings, `{"..."}`, template literals (interpolations dropped),
 * and helper calls like `cn("a", cond && "b")` / `clsx(...)`.
 */
export function extractClassNames(code: string): ExtractedClass[] {
  const found: ExtractedClass[] = [];
  const lineStarts = buildLineStarts(code);

  CLASS_ATTR_RE.lastIndex = 0;
  let attrMatch: RegExpExecArray | null;

  while ((attrMatch = CLASS_ATTR_RE.exec(code)) !== null) {
    const valueStart = attrMatch.index + attrMatch[0].length;
    const region = readAttributeValue(code, valueStart);
    if (!region) continue;

    for (const literal of readStringLiterals(code, region.start, region.end)) {
      // Scan with positions so each token maps to its own line. Template
      // interpolations were blanked out (not removed), so offsets stay aligned
      // with the original source.
      const tokenRe = /\S+/g;
      let token: RegExpExecArray | null;
      while ((token = tokenRe.exec(literal.text)) !== null) {
        found.push({
          raw: token[0],
          line: offsetToLine(lineStarts, literal.offset + token.index),
        });
      }
    }

    // Continue scanning after this attribute value.
    CLASS_ATTR_RE.lastIndex = region.end;
  }

  if (found.length === 0 && isBareClassList(code)) {
    const tokenRe = /\S+/g;
    let token: RegExpExecArray | null;
    while ((token = tokenRe.exec(code)) !== null) {
      found.push({ raw: token[0], line: offsetToLine(lineStarts, token.index) });
    }
  }
  return found;
}

/**
 * True when the whole input is a class string rather than markup.
 *
 * Shared with the repair pass so "linted as a class list" and "rewritten as a
 * class list" cannot disagree: a bare list the linter reads is the same list
 * the repair pass must rewrite.
 */
export function isBareClassList(code: string): boolean {
  const tokens = code.trim().split(/\s+/);
  return tokens.length > 0 && tokens.every((token) =>
    /^[^\s"'{}=<>;`]+$/.test(token) &&
    (
      token.includes("-") ||
      token.includes(":") ||
      token.includes("[") ||
      token.includes("]") ||
      /^(block|inline|flex|grid|hidden|relative|absolute|fixed|sticky|italic|underline|truncate|uppercase|lowercase)$/.test(token)
    ),
  );
}

/** Expressions can contain runtime values even when some literals are readable. */
function measureCoverage(code: string): StyleLintReport["coverage"] {
  const matcher = new RegExp(CLASS_ATTR_RE.source, "g");
  let classAttributes = 0;
  let dynamicAttributes = 0;
  for (const match of code.matchAll(matcher)) {
    classAttributes += 1;
    const region = readAttributeValue(code, match.index + match[0].length);
    const value = region ? code.slice(region.start, region.end).trim() : "";
    const literal = /^(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)$/s.test(value);
    if (!literal || value.includes("\\") || (value.startsWith("`") && value.includes("${"))) dynamicAttributes += 1;
  }
  return { classAttributes, dynamicAttributes, requiredScope: "file" };
}

/**
 * Determines the source range holding an attribute value.
 * Returns the span to search for string literals, or null if unparseable.
 */
function readAttributeValue(
  code: string,
  from: number,
): { start: number; end: number } | null {
  let i = from;
  while (i < code.length && /\s/.test(code[i])) i += 1;
  if (i >= code.length) return null;

  const opener = code[i];

  if (opener === '"' || opener === "'") {
    const close = findStringEnd(code, i, opener, code.length);
    if (close === -1) return null;
    return { start: i, end: close + 1 };
  }

  if (opener === "{") {
    const close = findMatchingBrace(code, i);
    if (close === -1) return null;
    return { start: i + 1, end: close };
  }

  return null;
}

/** Finds the index of the `}` matching the `{` at `open`, ignoring braces in strings. */
function findMatchingBrace(code: string, open: number): number {
  let depth = 0;
  let quote: string | null = null;

  for (let i = open; i < code.length; i += 1) {
    const ch = code[i];

    if (quote) {
      if (ch === "\\") {
        i += 1;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }

  return -1;
}

/**
 * Yields the contents of every string literal in [start, end).
 * Template-literal interpolations are replaced with whitespace so that classes
 * on either side stay separate tokens.
 */
function readStringLiterals(
  code: string,
  start: number,
  end: number,
): Array<{ text: string; offset: number }> {
  const literals: Array<{ text: string; offset: number }> = [];
  let i = start;

  while (i < end) {
    const ch = code[i];

    if (ch === '"' || ch === "'") {
      const close = findStringEnd(code, i, ch, end);
      if (close === -1) break;
      literals.push({ text: code.slice(i + 1, close), offset: i + 1 });
      i = close + 1;
      continue;
    }

    if (ch === "`") {
      const close = findStringEnd(code, i, "`", end);
      if (close === -1) break;
      const rawTemplate = code.slice(i + 1, close);
      literals.push({ text: stripInterpolations(rawTemplate), offset: i + 1 });
      i = close + 1;
      continue;
    }

    i += 1;
  }

  return literals;
}

function findStringEnd(
  code: string,
  open: number,
  quote: string,
  limit: number,
): number {
  for (let i = open + 1; i < limit; i += 1) {
    if (code[i] === "\\") {
      i += 1;
      continue;
    }
    if (code[i] === quote) return i;
  }
  return -1;
}

/** Replaces `${...}` spans with spaces, preserving offsets and token boundaries. */
function stripInterpolations(template: string): string {
  let out = "";
  let i = 0;

  while (i < template.length) {
    if (template[i] === "$" && template[i + 1] === "{") {
      const close = findMatchingBrace(template, i + 1);
      const stop = close === -1 ? template.length : close + 1;
      out += " ".repeat(stop - i);
      i = stop;
      continue;
    }
    out += template[i];
    i += 1;
  }

  return out;
}

function buildLineStarts(code: string): number[] {
  const starts = [0];
  for (let i = 0; i < code.length; i += 1) {
    if (code[i] === "\n") starts.push(i + 1);
  }
  return starts;
}

function offsetToLine(lineStarts: number[], offset: number): number {
  let low = 0;
  let high = lineStarts.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (lineStarts[mid] <= offset) low = mid;
    else high = mid - 1;
  }
  return low + 1;
}

/**
 * Strips Tailwind variant prefixes, keeping the utility itself.
 *
 * Splits on the last top-level `:` so bracketed variants survive intact
 * (`data-[state=open]:bg-red` -> `bg-red`, `[&>*]:p-4` -> `p-4`).
 * Leading `!` (important) is dropped; opacity (`bg-white/50`) is NOT, because
 * `bg-white` and `bg-white/50` mean different things to a style rule.
 */
export function stripVariants(className: string): string {
  let depth = 0;
  let lastColon = -1;

  for (let i = 0; i < className.length; i += 1) {
    const ch = className[i];
    if (ch === "[" || ch === "(") depth += 1;
    else if (ch === "]" || ch === ")") depth -= 1;
    else if (ch === ":" && depth === 0) lastColon = i;
  }

  const base = lastColon === -1 ? className : className.slice(lastColon + 1);
  return base.replace(/^!|!$/g, "");
}

/**
 * Canonical form used only when checking required classes.
 *
 * The same class can be spelled several ways without rendering differently:
 * `shadow-[4px_4px_0_#000]` and `shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]` draw
 * the same box-shadow, and the curated required rules plus the generated
 * recipes routinely pick different spellings of one look. Declaring a class
 * missing because of its spelling trains users to ignore the linter, so both
 * sides are compared in canonical form.
 *
 * Deliberately conservative: only the arbitrary value changes, and only in
 * ways that cannot alter rendering - underscores for spaces, units on zero,
 * color formats, and a repeated zero length in shadow values. It is never
 * applied to forbidden matching, where patterns stay authoritative.
 */
export function canonicalRequiredClass(className: string): string {
  const bare = className.replace(/^!|!$/g, "");
  const open = bare.indexOf("[");
  if (open === -1) return bare;
  const close = bare.lastIndexOf("]");
  if (close <= open) return bare;
  const head = bare.slice(0, open + 1);
  const tail = bare.slice(close);
  let body = bare.slice(open + 1, close).replace(/_/g, " ");
  body = body.replace(/\b0(?:\.0+)?(?:px|em|rem|%)\b/g, "0");
  body = normalizeColors(body);
  // shadow-[4px_4px_0_#000] omits the spread zero that
  // shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] spells out. Collapse zero runs
  // that follow a length so both spellings land on one form. Zero runs at
  // the start are left alone: offsets are meaningful positions.
  if (/^!?shadow-\[$/.test(head)) {
    body = body.replace(/(\S)(\s0)(?:\s0)+(?=\s)/g, "$1$2");
  }
  return head + body + tail;
}

function formatAlpha(alpha: number): string {
  if (alpha >= 1) return "1";
  const trimmed = alpha.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
  return trimmed === "" ? "0" : trimmed;
}

/** #abc, #aabbcc, #aabbccdd, rgb() and rgba() all become rgba(r,g,b,a). */
function normalizeColors(value: string): string {
  return value.replace(
    /#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})|rgba?\(\s*([^)]*?)\s*\)/g,
    (match, hex: string | undefined, fn: string | undefined) => {
      if (hex) {
        const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
        const r = parseInt(full.slice(0, 2), 16);
        const g = parseInt(full.slice(2, 4), 16);
        const b = parseInt(full.slice(4, 6), 16);
        const alpha = full.length === 8 ? parseInt(full.slice(6, 8), 16) / 255 : 1;
        return `rgba(${r},${g},${b},${formatAlpha(alpha)})`;
      }
      const parts = (fn ?? "").split(/[\s,]+/).filter(Boolean);
      if (parts.length < 3) return match;
      const [r, g, b] = parts.slice(0, 3).map((p) => String(Math.round(parseFloat(p))));
      const rawAlpha = parts[3];
      const alpha = rawAlpha === undefined
        ? 1
        : rawAlpha.endsWith("%")
          ? parseFloat(rawAlpha) / 100
          : parseFloat(rawAlpha);
      return `rgba(${r},${g},${b},${formatAlpha(alpha)})`;
    },
  );
}

/** Normalized rule set merged from both sources. */
export interface MergedRules {
  /** Exact forbidden class -> reason. Curated reasons win over generated ones. */
  forbiddenClasses: Map<string, { reason: string; source: StyleLintRuleSource }>;
  forbiddenPatterns: Array<{
    pattern: RegExp;
    source: StyleLintRuleSource;
    reasons: Record<string, string>;
  }>;
  required: Map<StyleLintComponent, { classes: string[]; source: StyleLintRuleSource }>;
  /**
   * Classes the style itself requires. Never reported as violations, even when
   * a forbidden rule matches them.
   *
   * Neo-brutalist forbids `transition-all` yet requires it with duration-200.
   * Without this exemption the
   * linter fires on the style's own canonical code, which destroys trust faster
   * than missing a real violation.
   */
  exempt: Set<string>;
  recommended?: {
    borderRadius?: string;
    shadow?: string;
    transition?: string;
    spacing?: string;
  };
  tokens?: StyleTokens;
  recipes?: Record<string, ComponentRecipe>;
  sources: StyleLintRuleSource[];
  unsupportedRules?: string[];
}

/**
 * Merges curated and token-derived rules into one rule set.
 * Forbidden rules are unioned; registered required contracts are kept aligned
 * by check:recipe-lint. Curated precedence remains for compatibility.
 */
export function mergeStyleRules(slug: string): MergedRules {
  const rules = mergeRulesFromParts(getStyleTokens(slug), getStyleLintRules(slug));
  rules.recipes = getStyleRecipes(slug)?.recipes;
  return rules;
}

/**
 * Build rules from tokens supplied directly rather than looked up by slug.
 *
 * Rule merging only ever needed the tokens object and (optionally) a curated
 * rule set. Submissions carry their own tokens and are not registered yet, so
 * they must lint through this entry point; `mergeStyleRules` is the
 * registry-backed wrapper around it.
 *
 * @param curatedSlug Optional registered slug whose hand-written rules should
 *   also apply. Submissions normally omit it: an unregistered style has no
 *   curated rules, so linting checks it against its own declared tokens only.
 */
export function mergeRulesFromTokens(
  tokens: StyleTokens | undefined,
  curatedSlug?: string,
): MergedRules {
  return mergeRulesFromParts(
    tokens,
    curatedSlug ? getStyleLintRules(curatedSlug) : undefined,
  );
}

type CuratedRules = ReturnType<typeof getStyleLintRules>;

function mergeRulesFromParts(
  tokens: StyleTokens | undefined,
  curated: CuratedRules,
): MergedRules {
  const merged: MergedRules = {
    forbiddenClasses: new Map(),
    forbiddenPatterns: [],
    required: new Map(),
    exempt: new Set(),
    sources: [],
    unsupportedRules: [],
  };

  if (tokens) {
    merged.sources.push("tokens");
    merged.tokens = tokens;

    for (const cls of tokens.forbidden.classes) {
      merged.forbiddenClasses.set(cls, {
        reason: tokens.forbidden.reasons[cls] ?? `"${cls}" is forbidden in this style`,
        source: "tokens",
      });
    }
    for (const pattern of tokens.forbidden.patterns) {
      const compiled = compilePattern(pattern);
      if (compiled) {
        merged.forbiddenPatterns.push({
          pattern: compiled,
          source: "tokens",
          reasons: tokens.forbidden.reasons,
        });
      } else {
        merged.unsupportedRules?.push(pattern);
      }
    }
    for (const [component, entries] of Object.entries(tokens.required)) {
      const classes = splitRequiredEntries(entries);
      merged.required.set(component, { classes, source: "tokens" });
      for (const cls of classes) merged.exempt.add(stripVariants(cls));
    }
  }

  if (curated) {
    merged.sources.push("curated");
    merged.recommended = curated.recommended;

    for (const cls of curated.forbidden.classes) {
      // Curated reasons are hand-written, so they take precedence.
      merged.forbiddenClasses.set(cls, {
        reason:
          curated.forbidden.reasons[cls] ??
          `"${cls}" is forbidden in ${curated.name}`,
        source: "curated",
      });
    }
    for (const pattern of curated.forbidden.patterns) {
      // Rebuild without the global flag: a shared /g regex carries lastIndex
      // between .test() calls and would report inconsistently.
      merged.forbiddenPatterns.push({
        pattern: new RegExp(pattern.source, pattern.flags.replace(/g/g, "")),
        source: "curated",
        reasons: curated.forbidden.reasons,
      });
    }
    for (const [component, entries] of Object.entries(curated.required)) {
      if (!entries?.length) continue;
      // Unlike forbidden rules, required sets are NOT unioned: the two sources
      // express the same visual requirement in different notations
      // (shadow-[4px_4px_0_#000] vs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]).
      // Unioning them would demand both spellings at once. Curated wins.
      const classes = splitRequiredEntries(entries);
      merged.required.set(component, { classes, source: "curated" });
      // Exemptions still accumulate across both sources: a class required by
      // either source must not be reported, whichever source banned it.
      for (const cls of classes) merged.exempt.add(stripVariants(cls));
    }
  }

  return merged;
}

/** Required entries may bundle several classes ("border-2 border-black"). */
function splitRequiredEntries(entries: string[] | undefined): string[] {
  if (!entries?.length) return [];
  const out: string[] = [];
  for (const entry of entries) {
    for (const token of entry.split(/\s+/)) {
      const trimmed = token.trim();
      if (trimmed) out.push(trimmed);
    }
  }
  return out;
}

/** A recipe variant can replace a required base color. Require its complete
 * base and variant together, including all the replacement colors. */
function matchesRecipeOverride(
  recipe: ComponentRecipe | undefined,
  missing: string[],
  present: Set<string>,
): boolean {
  const base = recipe?.skeleton?.baseClasses;
  if (!Array.isArray(base) || !recipe?.variants) return false;
  const baseClasses = new Set(base.join(" ").split(/\s+/));
  const slots = missing.map(recipeColorSlot);
  if (missing.some((cls, i) => !slots[i] || !baseClasses.has(cls))) return false;

  for (const variant of Object.values(recipe.variants)) {
    if (!Array.isArray(variant?.classes)) continue;
    for (const states of [[], ...Object.values(recipe.states ?? {})]) {
      if (!Array.isArray(states)) continue;
      const classes = mergeRecipeClasses({ base, variant: variant.classes, params: [], states }).split(" ");
      if (classes.every((cls) => present.has(cls)) &&
          slots.every((slot) => classes.some((cls) => recipeColorSlot(cls) === slot))) return true;
    }
  }
  return false;
}

function compilePattern(pattern: string): RegExp | null {
  try {
    return new RegExp(pattern);
  } catch {
    // A malformed pattern in style data must not break linting.
    return null;
  }
}

/**
 * Derives a concrete replacement class for a forbidden one.
 *
 * Only returns real class values pulled from the style's own tokens. It never
 * echoes the reason back: the reason is already shown next to the violation,
 * and repeating it as the "fix" is noise. When nothing concrete can be derived,
 * the reason alone has to carry the guidance.
 */
function deriveFix(
  baseClassName: string,
  rules: MergedRules,
): string | undefined {
  const tokens = rules.tokens;
  const recommended = rules.recommended;

  // Tokens hold literal classes; `recommended` is prose more often than not,
  // so tokens win when both are available.
  if (baseClassName.startsWith("rounded")) {
    return tokens?.border.radius ?? recommended?.borderRadius;
  }
  if (baseClassName.startsWith("shadow")) {
    return tokens?.shadow.md ?? recommended?.shadow;
  }
  if (
    baseClassName.startsWith("transition") ||
    baseClassName.startsWith("duration")
  ) {
    return tokens?.interaction.transition ?? recommended?.transition;
  }
  if (baseClassName.startsWith("border")) {
    if (!tokens) return undefined;
    return `${tokens.border.width} ${tokens.border.color}`.trim() || undefined;
  }
  if (baseClassName.startsWith("bg-")) {
    return tokens?.colors.background.primary;
  }
  if (baseClassName.startsWith("text-")) {
    return tokens?.colors.text.primary;
  }
  if (baseClassName.startsWith("p-") || baseClassName.startsWith("gap-")) {
    return tokens?.spacing.card ?? recommended?.spacing;
  }
  return undefined;
}

/**
 * Lints code against a style's rules.
 *
 * @param slug  Style identifier, e.g. "glassmorphism".
 * @param code  Source to check. JSX/TSX, HTML, or a bare class string.
 */
export function lintStyleCode(
  slug: string,
  code: string,
  options: StyleLintOptions = {},
): StyleLintReport {
  return lintCodeWithRules(mergeStyleRules(slug), code, { ...options, slug });
}

/**
 * Lints code against a rule set built ahead of time.
 *
 * Lets callers lint against rules that never came from the registry — a
 * submission checked against its own declared tokens is the motivating case.
 */
export function lintCodeWithRules(
  rules: MergedRules,
  code: string,
  options: StyleLintOptions = {},
): StyleLintReport {
  const extracted = extractClassNames(code);
  const violations: StyleLintViolation[] = [];

  for (const { raw, line } of extracted) {
    const base = stripVariants(raw);

    // The style asked for this class. Never report it, whatever the ban says.
    if (rules.exempt.has(base)) continue;

    const exact = rules.forbiddenClasses.get(base);
    if (exact) {
      violations.push({
        className: raw,
        baseClassName: base,
        line,
        severity: "error",
        source: exact.source,
        rule: "forbidden-class",
        reason: exact.reason,
        fix: deriveFix(base, rules),
      });
      continue;
    }

    // Patterns are written against the utility, so test the stripped form.
    // Testing the raw token would let a variant prefix mask a match.
    const matched = rules.forbiddenPatterns.find((entry) => entry.pattern.test(base));
    if (matched) {
      const reason =
        matched.reasons[base] ??
        `"${base}" matches a forbidden pattern for this style (${matched.pattern.source})`;
      violations.push({
        className: raw,
        baseClassName: base,
        line,
        severity: "error",
        source: matched.source,
        rule: "forbidden-pattern",
        reason,
        fix: deriveFix(base, rules),
      });
    }
  }

  const missingRequired: StyleLintMissingRequired[] = [];
  const present = new Set(extracted.map((entry) => entry.raw));
  // A hover/dark-only utility does not satisfy a required default utility.
  const presentBase = new Set(extracted.filter((entry) =>
    entry.raw.replace(/^!|!$/g, "") === stripVariants(entry.raw),
  ).map((entry) => stripVariants(entry.raw)));
  const presentCanon = new Set(extracted.map((entry) => canonicalRequiredClass(entry.raw)));
  const presentBaseCanon = new Set(extracted.filter((entry) =>
    entry.raw.replace(/^!|!$/g, "") === stripVariants(entry.raw),
  ).map((entry) => canonicalRequiredClass(stripVariants(entry.raw))));

  for (const component of options.checkRequired ?? []) {
    const requirement = rules.required.get(component);
    if (!requirement?.classes.length) continue;

    const missing = requirement.classes.filter((cls) => {
      if (present.has(cls)) return false;
      if (cls === stripVariants(cls) && presentBase.has(cls)) return false;
      const canon = canonicalRequiredClass(cls);
      return !presentCanon.has(canon) && !(cls === stripVariants(cls) && presentBaseCanon.has(canon));
    });
    if (missing.length && !matchesRecipeOverride(rules.recipes?.[component], missing, present)) {
      missingRequired.push({ component, missing, source: requirement.source });
    }
  }

  const coverage = measureCoverage(code);
  const warnings: string[] = [];
  if (rules.sources.length === 0) warnings.push("No lint rules are available for this style.");
  if (extracted.length === 0) warnings.push("No statically readable class tokens were found.");
  if (coverage.dynamicAttributes > 0) warnings.push("Runtime class expressions require manual review; only their string literals were checked.");
  if (rules.unsupportedRules?.length) warnings.push("Some forbidden patterns could not be compiled.");
  if (missingRequired.length > 0 && !options.strict) warnings.push("Missing required classes are advisory; enable strict to fail them.");
  const failed = violations.length > 0 || (options.strict === true && missingRequired.length > 0 && coverage.dynamicAttributes === 0);
  const uncertain = rules.sources.length === 0 || extracted.length === 0 || coverage.dynamicAttributes > 0 || Boolean(rules.unsupportedRules?.length);
  const status = failed ? "fail" : uncertain ? "inconclusive" : "pass";
  return {
    slug: options.slug ?? "",
    ok: status === "pass",
    status,
    coverage,
    warnings,
    violations,
    missingRequired,
    checkedClasses: extracted.length,
    ruleSources: rules.sources,
  };
}

/** True when the style has any rules to lint against. */
export function hasLintableRules(slug: string): boolean {
  return mergeStyleRules(slug).sources.length > 0;
}
