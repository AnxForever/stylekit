import { getSupabaseAdmin } from "@/lib/supabase/server";
import {
  deleteR2Objects,
  getR2Config,
  getR2ObjectKey,
  getR2PublicUrl,
  isR2StorageConfigured,
  listR2ObjectKeys,
  putR2Object,
} from "./r2";

export { isR2StorageConfigured };

export type PublicObjectBody = Blob | Buffer | Uint8Array;

function getSupabaseStorage(bucket: string) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    throw new Error("Supabase storage is not configured.");
  }
  return admin.storage.from(bucket);
}

export async function uploadPublicObject(options: {
  bucket: string;
  key: string;
  body: PublicObjectBody;
  contentType: string;
  cacheControl: string;
  upsert: boolean;
}): Promise<string> {
  if (isR2StorageConfigured()) {
    const key = getR2ObjectKey(options.bucket, options.key);
    const body = options.body instanceof Blob
      ? Buffer.from(await options.body.arrayBuffer())
      : Buffer.from(options.body);

    return putR2Object({
      key,
      body,
      contentType: options.contentType,
      cacheControl: options.cacheControl,
      onlyIfAbsent: !options.upsert,
    });
  }

  const storage = getSupabaseStorage(options.bucket);
  const { error } = await storage.upload(options.key, options.body, {
    cacheControl: options.cacheControl,
    contentType: options.contentType,
    upsert: options.upsert,
  });
  if (error) {
    throw new Error(error.message);
  }

  const { data } = storage.getPublicUrl(options.key);
  return data.publicUrl;
}

export async function deletePublicObjects(bucket: string, keys: string[]): Promise<void> {
  if (keys.length === 0) return;

  if (isR2StorageConfigured()) {
    await deleteR2Objects(keys.map((key) => getR2ObjectKey(bucket, key)));
    return;
  }

  const { error } = await getSupabaseStorage(bucket).remove(keys);
  if (error) {
    throw new Error(error.message);
  }
}

export async function deletePublicObjectPrefix(bucket: string, prefix: string): Promise<void> {
  if (isR2StorageConfigured()) {
    const r2Prefix = getR2ObjectKey(bucket, prefix);
    const keys = await listR2ObjectKeys(r2Prefix);
    await deleteR2Objects(keys);
    return;
  }

  const storage = getSupabaseStorage(bucket);
  const { data, error } = await storage.list(prefix, { limit: 1000 });
  if (error) {
    throw new Error(error.message);
  }
  const items = (data ?? []) as Array<{ name: string }>;
  if (items.length === 0) return;

  await deletePublicObjects(bucket, items.map((item) => item.name));
}

export function extractPublicObjectKey(bucket: string, url: string): string | null {
  const r2Config = getR2Config();
  if (r2Config && url.startsWith(`${r2Config.publicBaseUrl}/`)) {
    const objectKey = decodeURIComponent(url.slice(r2Config.publicBaseUrl.length + 1).split("?")[0]);
    return objectKey.startsWith(`${bucket}/`) ? objectKey.slice(`${bucket}/`.length) : null;
  }

  const marker = `/storage/v1/object/public/${bucket}/`;
  if (!url.includes(marker)) return null;
  return decodeURIComponent(url.split(marker)[1]?.split("?")[0] ?? "") || null;
}

export async function deletePublicObjectByUrl(bucket: string, url: string): Promise<boolean> {
  const r2Config = getR2Config();
  if (r2Config && url.startsWith(`${r2Config.publicBaseUrl}/`)) {
    const objectKey = decodeURIComponent(url.slice(r2Config.publicBaseUrl.length + 1).split("?")[0]);
    if (!objectKey.startsWith(`${bucket}/`)) return false;
    await deleteR2Objects([objectKey]);
    return true;
  }

  const marker = `/storage/v1/object/public/${bucket}/`;
  if (!url.includes(marker)) return false;
  const key = decodeURIComponent(url.split(marker)[1]?.split("?")[0] ?? "");
  if (!key) return false;

  const { error } = await getSupabaseStorage(bucket).remove([key]);
  if (error) {
    throw new Error(error.message);
  }
  return true;
}

export function getR2UploadUrl(bucket: string, key: string): string {
  return getR2PublicUrl(getR2ObjectKey(bucket, key));
}
