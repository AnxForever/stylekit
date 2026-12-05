import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getAuthServerClient } from "@/lib/auth/supabase-server";
import {
  deletePublicObjectPrefix,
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

async function removeUserAvatars(userId: string) {
  await deletePublicObjectPrefix(AVATAR_BUCKET, `${userId}/`);
}

export async function POST(request: Request) {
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

  const extension = MIME_TO_EXTENSION[file.type];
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
  await removeUserAvatars(user!.id);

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

export async function DELETE() {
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

  await removeUserAvatars(user!.id);
  return NextResponse.json({ avatarUrl: "" });
}
