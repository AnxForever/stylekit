import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getAuthServerClient } from "@/lib/auth/supabase-server";
import { verifyTrustedOrigin } from "@/lib/security/request-origin";
import { compressAvatar, MAX_AVATAR_INPUT_BYTES } from "@/lib/storage/avatar-image";
import { getR2Config, putR2Object } from "@/lib/storage/r2";

export const runtime = "nodejs";

const MAX_FORM_BYTES = MAX_AVATAR_INPUT_BYTES + 64 * 1024;

async function avatarContext(request: Request) {
  const origin = verifyTrustedOrigin(request);
  if (!origin.ok) return { response: NextResponse.json({ error: origin.error }, { status: origin.status ?? 403 }) };

  const auth = await getAuthServerClient();
  if (!auth) return { response: NextResponse.json({ error: "Auth is not configured" }, { status: 503 }) };
  const { data, error } = await auth.auth.getUser();
  const expectedUser = request.headers.get("x-stylekit-expected-user");
  if (error || !data.user || (expectedUser && expectedUser !== data.user.id)) {
    return { response: NextResponse.json({ error: "You must be signed in" }, { status: 401 }) };
  }
  return { user: data.user };
}

function tooLarge() {
  return NextResponse.json({ error: "Avatar file is too large" }, { status: 413 });
}

export async function POST(request: Request) {
  const { user, response } = await avatarContext(request);
  if (response) return response;
  if (!getR2Config()) {
    return NextResponse.json({ error: "Avatar storage is not configured" }, { status: 503 });
  }
  if (Number(request.headers.get("content-length")) > MAX_FORM_BYTES) return tooLarge();

  // Bound chunked bodies as well, before the multipart parser buffers the file.
  let bytes = 0;
  let form: FormData;
  try {
    const body = request.body?.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        bytes += chunk.byteLength;
        if (bytes > MAX_FORM_BYTES) throw new Error("Upload exceeds the byte limit");
        controller.enqueue(chunk);
      },
    }), { preventCancel: true });
    form = await new Response(body, {
      headers: { "content-type": request.headers.get("content-type") ?? "" },
    }).formData();
  } catch {
    if (bytes > MAX_FORM_BYTES) return tooLarge();
    return NextResponse.json({ error: "Invalid avatar upload" }, { status: 400 });
  }
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) {
    return NextResponse.json({ error: "Avatar file is required" }, { status: 400 });
  }
  if (file.size > MAX_AVATAR_INPUT_BYTES) return tooLarge();

  let body: Buffer;
  try {
    body = await compressAvatar(Buffer.from(await file.arrayBuffer()), file.type);
  } catch {
    return NextResponse.json({ error: "Choose a valid still JPG, PNG or WebP image" }, { status: 415 });
  }

  try {
    // A failed profile save must leave the previous avatar intact, even when
    // both versions share a format or two tabs upload at the same time.
    const avatarUrl = await putR2Object({
      key: `avatars/${user.id}/avatar-${randomUUID()}.webp`,
      body,
      contentType: "image/webp",
      cacheControl: "public, max-age=31536000, immutable",
      onlyIfAbsent: true,
    });
    return NextResponse.json({ avatarUrl });
  } catch {
    return NextResponse.json({ error: "Could not upload avatar" }, { status: 502 });
  }
}

export async function DELETE(request: Request) {
  const { user, response } = await avatarContext(request);
  if (response) return response;
  // Older tabs request cleanup after saving the profile. Submissions and
  // comments can still reference any previous avatar URL, so retain all keys.
  const current = user.user_metadata?.avatar_url;
  return NextResponse.json({ avatarUrl: typeof current === "string" ? current : "" });
}
