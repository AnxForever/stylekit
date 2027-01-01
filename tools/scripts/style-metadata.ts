import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import type { StyleMeta } from "../../lib/styles/meta-types";
import type { DesignStyle } from "../../lib/styles/types";

// Adding a field to the lightweight catalog requires choosing its parity rule.
// A card may have shorter copy, search terms and a reduced display palette.
// The catalog can enrich older tag sets, but it must retain every authored tag.
const policy = {
  slug: "exact",
  name: "exact",
  nameEn: "exact",
  description: "display",
  descriptionEn: "display",
  cover: "exact",
  styleType: "exact",
  category: "exact",
  tags: "tags",
  compatibleWith: "exact",
  colors: "display",
  keywords: "display",
} as const satisfies Record<keyof StyleMeta, "exact" | "display" | "tags">;

type Field = keyof typeof policy;
type Review = { fields: string[]; definition: string; catalog: string };
type Issue = { slug: string; field?: Field; message: string };

function digest(record: DesignStyle | StyleMeta, fields: Field[]) {
  const values = fields.map((field) => [field, record[field]]);
  return createHash("sha256").update(JSON.stringify(values)).digest("hex");
}

/** Audit both source records, then check that delivery preserved each field's intended value. */
export function auditMetadata(
  definitions: readonly DesignStyle[],
  catalog: readonly StyleMeta[],
  published: readonly DesignStyle[],
  reviewed: Record<string, Review>,
) {
  const bySlug = new Map(catalog.map((entry) => [entry.slug, entry]));
  const deliveries = new Map(published.map((style) => [style.slug, style]));
  const differences: Record<string, Review> = {};
  const issues: Issue[] = [];

  for (const definition of definitions) {
    const { slug } = definition;
    const card = bySlug.get(slug);
    const detail = deliveries.get(slug);
    if (!card || !detail) {
      issues.push({ slug, message: "Missing catalog or detail entry." });
      continue;
    }

    const fields: Field[] = [];
    for (const field of Object.keys(policy) as Field[]) {
      const expected = field === "tags" ? card.tags : definition[field];
      if (!isDeepStrictEqual(detail[field], expected)) {
        issues.push({ slug, field, message: `Delivered ${field} differs from its source.` });
      }
      if (isDeepStrictEqual(card[field], definition[field])) continue;
      if (policy[field] === "exact" ||
          (field === "tags" && definition.tags.some((tag) => !card.tags.includes(tag)))) {
        issues.push({ slug, field, message: `Catalog ${field} differs from the style definition.` });
      } else {
        fields.push(field);
      }
    }
    if (fields.length) {
      const entry = { fields, definition: digest(definition, fields), catalog: digest(card, fields) };
      differences[slug] = entry;
      if (!isDeepStrictEqual(reviewed[slug], entry)) {
        issues.push({ slug, message: `Unreviewed catalog differences in ${fields.join(", ")}.` });
      }
    }
  }
  for (const slug of Object.keys(reviewed)) {
    if (!Object.hasOwn(differences, slug)) {
      issues.push({ slug, message: "Obsolete catalog difference. Remove the review entry." });
    }
  }
  return { differences, issues };
}
