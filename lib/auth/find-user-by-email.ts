import type { SupabaseClient, User } from "@supabase/supabase-js";
import { normalizeEmail } from "./email-otp";

type AdminDirectory = Pick<SupabaseClient["auth"]["admin"], "listUsers">;

/** Stop as soon as a verified login address matches, without retaining earlier pages. */
export async function findUserByEmail(
  admin: AdminDirectory,
  email: string,
): Promise<User | null> {
  const target = normalizeEmail(email);
  if (!target) return null;
  const perPage = 1000;
  const pageStarts = new Set<string>();
  let seen = 0;

  // Increment locally. Some Auth SDK versions truncate multi-digit Link page numbers.
  for (let page = 1; ; page++) {
    const { data, error } = await admin.listUsers({ page, perPage });
    if (error) throw error;

    const match = data.users.find(
      (user) => typeof user.email === "string" && normalizeEmail(user.email) === target,
    );
    if (match) return match;

    seen += data.users.length;
    if (!data.users.length || (data.total > 0 && seen >= data.total)) return null;
    const hasMore = data.nextPage != null || data.lastPage > page || data.total > seen;
    if (!hasMore && data.users.length < perPage) return null;

    // Bound the scan if an upstream cache ignores the requested page number.
    const firstId = data.users[0].id;
    if (pageStarts.has(firstId)) return null;
    pageStarts.add(firstId);
  }
}
