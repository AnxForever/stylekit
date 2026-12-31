import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { getServerUser } from "@/lib/auth/supabase-server";
import { isSupabaseConfigured } from "@/lib/submit/reviewer-supabase";
import { verifyTrustedOrigin } from "@/lib/security/request-origin";
import { buildLegacyUserSessionId, isMissingUserIdColumnError } from "@/lib/community/db-compat";
import { FAVORITES_TABLE } from "@/lib/favorites/server";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const mergeSchema = z.object({
  slugs: z.array(z.string().regex(SLUG_RE)).max(200),
});

export async function POST(request: Request) {
  const originCheck = verifyTrustedOrigin(request);
  if (!originCheck.ok) {
    return NextResponse.json(
      { success: false, error: originCheck.error },
      { status: originCheck.status ?? 403 }
    );
  }

  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json(
      { success: false, error: "Authentication required" },
      { status: 401 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "Database not configured" },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = mergeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid slugs array" },
        { status: 400 }
      );
    }

    const slugs = [...new Set(parsed.data.slugs)];
    if (!slugs.length) {
      return NextResponse.json({ success: true, merged: 0 });
    }

    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    const merged = await upsertFavoritesForUser(sb, user.id, slugs).catch(() => false);

    if (!merged) {
      return NextResponse.json(
        { success: false, error: "Failed to merge favorites" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, merged: slugs.length });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}

async function getRequestUser(request: Request) {
  const cookieUser = await getServerUser();
  if (cookieUser) {
    return cookieUser;
  }

  const token = getBearerToken(request);
  if (!token) {
    return null;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return null;
  }

  const { createClient } = await import("@supabase/supabase-js");
  const sb = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const {
    data: { user },
  } = await sb.auth.getUser(token);
  return user ?? null;
}

function getBearerToken(request: Request): string | null {
  const auth = request.headers.get("authorization");
  if (!auth) return null;
  const [scheme, token] = auth.split(" ");
  if (!scheme || scheme.toLowerCase() !== "bearer") {
    return null;
  }
  const trimmed = token?.trim();
  return trimmed ? trimmed : null;
}

async function upsertFavoritesForUser(
  sb: SupabaseClient,
  userId: string,
  slugs: string[]
): Promise<boolean> {
  const userRows = slugs.map((slug) => ({
    user_id: userId,
    style_slug: slug,
  }));

  const { error } = await sb
    .from(FAVORITES_TABLE)
    .upsert(userRows, { onConflict: "user_id,style_slug", ignoreDuplicates: true });
  if (!isMissingUserIdColumnError(error)) return !error;

  const sessionRows = slugs.map((slug) => ({
    session_id: buildLegacyUserSessionId(userId),
    style_slug: slug,
  }));
  const legacy = await sb
    .from(FAVORITES_TABLE)
    .upsert(sessionRows, { onConflict: "session_id,style_slug", ignoreDuplicates: true });
  return !legacy.error;
}
