import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getAuthServerClient } from "@/lib/auth/supabase-server";
import { verifyTrustedOrigin } from "@/lib/security/request-origin";
import {
  deletePublicObjects,
  extractPublicObjectKey,
  isR2StorageConfigured,
  uploadPublicObject,
} from "@/lib/storage/public-storage";

export const runtime = "nodejs";

const AVATAR_BUCKET = "avatars";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MIME_TO_EXTENSION: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

async function getAuthenticatedUser() {
  const authClient = await getAuthServerClient();
  if (!authClient) {
    return { user: null, response: NextResponse.json({ error: "Auth is not configured" }, { status: 503 }) };
  }

  const { data, error } = await authClient.auth.getUser();
  if (error || !data.user) {
    return { user: null, response: NextResponse.json({ error: "You must be signed in" }, { status: 401 }) };
  }

  return { user: data.user, response: null };
}

async function ensureAvatarBucket(adminClient: NonNullable<ReturnType<typeof getAdminClient>>) {
  const { data: bucket } = await adminClient.storage.getBucket(AVATAR_BUCKET);
  if (bucket) {
    return null;
  }

  const { error } = await adminClient.storage.createBucket(AVATAR_BUCKET, {
    public: true,
    fileSizeLimit: `${MAX_FILE_SIZE}B`,
    allowedMimeTypes: Object.keys(MIME_TO_EXTENSION),
  });
  if (error && !/already exists/i.test(error.message)) {
    return NextResponse.json({ error: "Avatar storage is not available" }, { status: 503 });
  }

  return null;
}

export async function POST(request: Request) {
  const origin = verifyTrustedOrigin(request);
  if (!origin.ok) return NextResponse.json({ error: origin.error }, { status: origin.status ?? 403 });
  const { user, response } = await getAuthenticatedUser();
  if (response) {
    return response;
  }

  const adminClient = getAdminClient();
  if (!isR2StorageConfigured() && !adminClient) {
    return NextResponse.json({ error: "Avatar storage is not configured" }, { status: 503 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_FILE_SIZE + 64 * 1024) {
    return NextResponse.json({ error: "Avatar file is too large" }, { status: 413 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Avatar file is required" }, { status: 400 });
  }

  const extension = Object.hasOwn(MIME_TO_EXTENSION, file.type) && MIME_TO_EXTENSION[file.type];
  if (!extension) {
    return NextResponse.json({ error: "Only JPG, PNG, and WebP images are supported" }, { status: 415 });
  }
  if (file.size === 0 || file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "Avatar file is too large" }, { status: 413 });
  }

  if (!isR2StorageConfigured()) {
    const bucketError = await ensureAvatarBucket(adminClient!);
    if (bucketError) {
      return bucketError;
    }
  }

  const path = `${user!.id}/avatar.${extension}`;

  let avatarUrl: string;
  try {
    avatarUrl = await uploadPublicObject({
      bucket: AVATAR_BUCKET,
      key: path,
      body: file,
      contentType: file.type,
      cacheControl: "31536000",
      upsert: true,
    });
  } catch {
    return NextResponse.json({ error: "Could not upload avatar" }, { status: 502 });
  }
  return NextResponse.json({ avatarUrl: `${avatarUrl}?v=${Date.now()}` });
}

export async function DELETE(request: Request) {
  const origin = verifyTrustedOrigin(request);
  if (!origin.ok) return NextResponse.json({ error: origin.error }, { status: origin.status ?? 403 });
  const { user, response } = await getAuthenticatedUser();
  if (response) {
    return response;
  }

  const adminClient = getAdminClient();
  if (!isR2StorageConfigured() && !adminClient) {
    return NextResponse.json({ error: "Avatar storage is not configured" }, { status: 503 });
  }

  if (!isR2StorageConfigured()) {
    const bucketError = await ensureAvatarBucket(adminClient!);
    if (bucketError) {
      return bucketError;
    }
  }

  const keys = Object.values(MIME_TO_EXTENSION).map((extension) => `${user!.id}/avatar.${extension}`);
  if (new URL(request.url).searchParams.has("stale")) {
    // Check the persisted profile, not a key supplied by the client. A failed
    // profile update must never cause the previous avatar to disappear.
    const currentUrl = user!.user_metadata?.avatar_url;
    if (currentUrl !== "") {
      let currentKey: string | null = null;
      try {
        if (typeof currentUrl === "string") currentKey = extractPublicObjectKey(AVATAR_BUCKET, currentUrl);
      } catch {
        // Invalid percent escapes in external profile metadata.
      }
      if (!currentKey || !keys.includes(currentKey)) {
        return NextResponse.json({ error: "No saved avatar to keep" }, { status: 409 });
      }
      await deletePublicObjects(AVATAR_BUCKET, keys.filter((key) => key !== currentKey));
      return NextResponse.json({ avatarUrl: currentUrl });
    }
  }

  await deletePublicObjects(AVATAR_BUCKET, keys);
  return NextResponse.json({ avatarUrl: "" });
}
