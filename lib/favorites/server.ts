import type { SupabaseClient } from "@supabase/supabase-js";

// Migrations 001 and 042 define the same store for anonymous and account favorites.
export const FAVORITES_TABLE = "user_favorites";

/** Supabase caps each result page even when the requested limit is higher. */
export async function readFavoriteCounts(
  sb: SupabaseClient,
): Promise<Map<string, number> | null> {
  const counts = new Map<string, number>();
  const pageSize = 1000;
  let offset = 0;
  let total: number | null = null;

  do {
    const { data, error, count } = await sb
      .from(FAVORITES_TABLE)
      .select("style_slug", offset === 0 ? { count: "exact" } : {})
      .order("id")
      .range(offset, offset + pageSize - 1);
    if (error || !data) return null;
    if (!data.length) break;
    if (offset === 0) total = count;

    for (const { style_slug: slug } of data) {
      if (typeof slug !== "string" || !slug) continue;
      counts.set(slug, (counts.get(slug) ?? 0) + 1);
    }
    offset += data.length;
    if (total == null && data.length < pageSize) break;
  } while (total == null || offset < total);

  return counts;
}
