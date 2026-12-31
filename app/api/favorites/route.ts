import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { getServerUser } from "@/lib/auth/supabase-server";
import { isSupabaseConfigured } from "@/lib/submit/reviewer-supabase";
import { verifyTrustedOrigin } from "@/lib/security/request-origin";
import { buildLegacyUserSessionId, isMissingUserIdColumnError } from "@/lib/community/db-compat";
import { FAVORITES_TABLE } from "@/lib/favorites/server";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const slugSchema = z.string().regex(SLUG_RE);

export async function GET(request: Request) {
  return handleGetWithRequest(request);
}

async function handleGetWithRequest(request: Request) {
  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json(
      { success: false, error: "Authentication required" },
      { status: 401 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ success: true, favorites: [] });
  }

  const { createClient } = await import("@supabase/supabase-js");
  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  try {
    const favorites = await readFavoriteSlugsForUser(sb, user.id);
    return NextResponse.json({ success: true, favorites });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to load favorites" },
      { status: 500 }
    );
  }
}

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
    const slug = slugSchema.parse(body.slug);

    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    const inserted = await insertFavoriteForUser(sb, user.id, slug).catch(() => false);

    if (!inserted) {
      return NextResponse.json(
        { success: false, error: "Failed to add favorite" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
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
    const { searchParams } = new URL(request.url);
    const slug = slugSchema.parse(searchParams.get("slug"));

    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    const deleted = await deleteFavoriteForUser(sb, user.id, slug).catch(() => false);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Failed to remove favorite" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}

async function getRequestUser(request: Request) {
  const expectedUserId = request.headers.get("x-stylekit-expected-user")?.trim();
  const cookieUser = await getServerUser();
  if (cookieUser) {
    return !expectedUserId || cookieUser.id === expectedUserId ? cookieUser : null;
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
  if (!user || (expectedUserId && user.id !== expectedUserId)) return null;
  return user;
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

async function readFavoriteSlugsForUser(
  sb: SupabaseClient,
  userId: string
): Promise<string[]> {
  let result = await sb
    .from(FAVORITES_TABLE)
    .select("style_slug")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  // Databases predating migration 042 used session_id in the same table.
  if (isMissingUserIdColumnError(result.error)) {
    result = await sb
      .from(FAVORITES_TABLE)
      .select("style_slug")
      .in("session_id", [buildLegacyUserSessionId(userId), userId])
      .order("created_at", { ascending: false });
  }

  if (result.error) throw result.error;
  const slugs = new Set<string>();
  for (const row of result.data) {
    if (typeof row.style_slug === "string") slugs.add(row.style_slug);
  }
  return Array.from(slugs);
}

async function insertFavoriteForUser(
  sb: SupabaseClient,
  userId: string,
  slug: string
): Promise<boolean> {
  let { error } = await sb
    .from(FAVORITES_TABLE)
    .insert({ user_id: userId, style_slug: slug });

  if (isMissingUserIdColumnError(error)) {
    ({ error } = await sb
      .from(FAVORITES_TABLE)
      .insert({ session_id: buildLegacyUserSessionId(userId), style_slug: slug }));
  }

  return !error || error.code === "23505";
}

async function deleteFavoriteForUser(
  sb: SupabaseClient,
  userId: string,
  slug: string
): Promise<boolean> {
  let { error } = await sb
    .from(FAVORITES_TABLE)
    .delete()
    .eq("user_id", userId)
    .eq("style_slug", slug);

  if (isMissingUserIdColumnError(error)) {
    ({ error } = await sb
      .from(FAVORITES_TABLE)
      .delete()
      .in("session_id", [buildLegacyUserSessionId(userId), userId])
      .eq("style_slug", slug));
  }

  return !error;
}
