import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerUser } from "@/lib/auth/supabase-server";
import { isSupabaseConfigured } from "@/lib/submit/reviewer-supabase";
import { verifyTrustedOrigin } from "@/lib/security/request-origin";
import { isKitId, normalizeKits, resolveActiveKitId } from "@/lib/kit/storage";
import { isKitStorageUnavailable, readStoredKits, saveStoredKits } from "@/lib/kit/server";
import { KIT_DELETE_BATCH_SIZE, KIT_SYNC_USER_HEADER, type Kit } from "@/lib/kit/types";

// Loose shape check; normalizeKits does the real validation server-side.
const kitPayloadSchema = z.object({
  kits: z.array(z.unknown()).max(50),
  activeKitId: z.string().max(64).optional(),
  deletedKitIds: z.array(z.string().refine(isKitId)).max(KIT_DELETE_BATCH_SIZE).default([]),
});

function adminClient() {
  return import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  );
}

async function getRequestUser(request: Request) {
  const expectedUserId = request.headers.get(KIT_SYNC_USER_HEADER);
  const cookieUser = await getServerUser();
  if (cookieUser) return !expectedUserId || cookieUser.id === expectedUserId ? cookieUser : null;

  const auth = request.headers.get("authorization");
  const token = auth?.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : null;
  if (!token) return null;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;

  const { createClient } = await import("@supabase/supabase-js");
  const sb = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const {
    data: { user },
  } = await sb.auth.getUser(token);
  return user && (!expectedUserId || user.id === expectedUserId) ? user : null;
}

/** Loads the caller's stored kits. */
export async function GET(request: Request) {
  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json({ success: false, error: "Authentication required" }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ success: true, kits: [], activeKitId: "" });
  }

  const sb = await adminClient();
  const { data, error } = await readStoredKits(sb, user.id);

  if (error && !isKitStorageUnavailable(error)) {
    return NextResponse.json({ success: false, error: "Failed to load kits" }, { status: 500 });
  }

  const kits = normalizeKits(data?.kits);
  return NextResponse.json({
    success: true,
    kits,
    activeKitId: resolveActiveKitId(kits, data?.active_kit_id),
  });
}

export async function PUT(request: Request) {
  const originCheck = verifyTrustedOrigin(request);
  if (!originCheck.ok) {
    return NextResponse.json(
      { success: false, error: originCheck.error },
      { status: originCheck.status ?? 403 }
    );
  }

  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json({ success: false, error: "Authentication required" }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ success: false, error: "Database not configured" }, { status: 503 });
  }

  let incoming: Kit[];
  let requestedActive: string | undefined;
  let deletedKitIds: string[];
  try {
    const parsed = kitPayloadSchema.parse(await request.json());
    incoming = normalizeKits(parsed.kits);
    requestedActive = parsed.activeKitId;
    deletedKitIds = parsed.deletedKitIds;
  } catch {
    return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
  }

  const sb = await adminClient();
  const result = await saveStoredKits(sb, user.id, {
    kits: incoming,
    activeKitId: requestedActive,
    deletedKitIds,
  });
  if (result.kind === "saved") {
    return NextResponse.json({ success: true, persisted: true, ...result.collection });
  }
  if (result.kind === "unavailable") {
    return NextResponse.json({
      success: true,
      kits: incoming,
      activeKitId: resolveActiveKitId(incoming, requestedActive),
      persisted: false,
    });
  }
  if (result.kind === "conflict") {
    return NextResponse.json({ success: false, error: "Kit collection changed during sync" }, { status: 409 });
  }
  const error = result.kind === "load-failed" ? "Failed to load kits" : "Failed to save kits";
  return NextResponse.json({ success: false, error }, { status: 500 });
}
