import { createClient } from "@supabase/supabase-js";
import { getR2Config, getR2PublicUrl, putR2Object } from "../../lib/storage/r2";

const APPLY = process.argv.includes("--apply");
const BUCKETS = ["avatars", "support-acknowledgments"] as const;

type StorageFile = {
  id?: string | null;
  name: string;
  metadata?: { mimetype?: string; cacheControl?: string } | null;
};

async function listStorageFiles(storage: ReturnType<ReturnType<typeof createClient>["storage"]["from"]>, prefix = ""): Promise<StorageFile[]> {
  const files: StorageFile[] = [];
  let offset = 0;
  const pageSize = 100;

  while (true) {
    const { data, error } = await storage.list(prefix, {
      limit: pageSize,
      offset,
      sortBy: { column: "name", order: "asc" },
    });
    if (error) throw new Error(error.message);

    const items = (data ?? []) as StorageFile[];
    for (const item of items) {
      if (item.id) {
        files.push({ ...item, name: `${prefix}${item.name}` });
      } else {
        files.push(...await listStorageFiles(storage, `${prefix}${item.name}/`));
      }
    }

    offset += items.length;
    if (items.length < pageSize) break;
  }

  return files;
}

function contentTypeFor(path: string, mimeType?: string): string {
  if (mimeType) return mimeType;
  const extension = path.split(".").pop()?.toLowerCase();
  switch (extension) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    case "gif":
      return "image/gif";
    default:
      return "application/octet-stream";
  }
}

function normalizeUrl(url: string): string {
  return url.split("?")[0] ?? url;
}

async function main() {
  const r2Config = getR2Config();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!r2Config) throw new Error("R2 storage is not configured.");
  if (!supabaseUrl || !serviceRoleKey) throw new Error("Supabase admin credentials are not configured.");

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const urlMap = new Map<string, string>();
  let objectCount = 0;

  for (const bucket of BUCKETS) {
    const storage = supabase.storage.from(bucket);
    const files = await listStorageFiles(storage);

    for (const file of files) {
      const { data: downloaded, error: downloadError } = await storage.download(file.name);
      if (downloadError || !downloaded) {
        throw new Error(`[${bucket}/${file.name}] ${downloadError?.message ?? "download failed"}`);
      }

      const key = `${bucket}/${file.name}`;
      const body = Buffer.from(await downloaded.arrayBuffer());
      if (APPLY) {
        await putR2Object({
          key,
          body,
          contentType: contentTypeFor(file.name, file.metadata?.mimetype),
          cacheControl: file.metadata?.cacheControl ?? "31536000",
        });
      }

      const { data: legacy } = storage.getPublicUrl(file.name);
      urlMap.set(normalizeUrl(legacy.publicUrl), getR2PublicUrl(key));
      objectCount += 1;
    }
  }

  let supportRowsUpdated = 0;
  const { data: supportRows, error: supportError } = await supabase
    .from("support_acknowledgments")
    .select("id, receipt_path, celebration_path");
  if (supportError) throw new Error(`[support_acknowledgments] ${supportError.message}`);

  for (const row of supportRows ?? []) {
    const receiptPath = typeof row.receipt_path === "string" ? row.receipt_path : "";
    const celebrationPath = typeof row.celebration_path === "string" ? row.celebration_path : "";
    const nextReceiptPath = urlMap.get(normalizeUrl(receiptPath));
    const nextCelebrationPath = urlMap.get(normalizeUrl(celebrationPath));
    if (!nextReceiptPath && !nextCelebrationPath) continue;

    if (APPLY) {
      const { error } = await supabase
        .from("support_acknowledgments")
        .update({
          ...(nextReceiptPath ? { receipt_path: nextReceiptPath } : {}),
          ...(nextCelebrationPath ? { celebration_path: nextCelebrationPath } : {}),
        })
        .eq("id", row.id);
      if (error) throw new Error(`[support_acknowledgments/${row.id}] ${error.message}`);
    }
    supportRowsUpdated += 1;
  }

  let commentRowsUpdated = 0;
  const { data: commentRows, error: commentError } = await supabase
    .from("style_comments")
    .select("id, avatar_url")
    .not("avatar_url", "is", null);
  if (commentError) throw new Error(`[style_comments] ${commentError.message}`);

  for (const row of commentRows ?? []) {
    const avatarUrl = typeof row.avatar_url === "string" ? row.avatar_url : "";
    const nextAvatarUrl = urlMap.get(normalizeUrl(avatarUrl));
    if (!nextAvatarUrl) continue;

    if (APPLY) {
      const { error } = await supabase
        .from("style_comments")
        .update({ avatar_url: nextAvatarUrl })
        .eq("id", row.id);
      if (error) throw new Error(`[style_comments/${row.id}] ${error.message}`);
    }
    commentRowsUpdated += 1;
  }

  let usersUpdated = 0;
  let page = 1;
  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 100 });
    if (error) throw new Error(`[auth.users] ${error.message}`);
    const users = data.users ?? [];
    if (users.length === 0) break;

    for (const user of users) {
      const avatarUrl = typeof user.user_metadata?.avatar_url === "string"
        ? user.user_metadata.avatar_url
        : "";
      const nextAvatarUrl = urlMap.get(normalizeUrl(avatarUrl));
      if (!nextAvatarUrl) continue;

      if (APPLY) {
        const { error: updateError } = await supabase.auth.admin.updateUserById(user.id, {
          user_metadata: { ...user.user_metadata, avatar_url: nextAvatarUrl },
        });
        if (updateError) throw new Error(`[auth.users/${user.id}] ${updateError.message}`);
      }
      usersUpdated += 1;
    }

    if (users.length < 100) break;
    page += 1;
  }

  console.log(JSON.stringify({
    mode: APPLY ? "apply" : "dry-run",
    objects: objectCount,
    supportRowsUpdated,
    commentRowsUpdated,
    usersUpdated,
  }, null, 2));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
