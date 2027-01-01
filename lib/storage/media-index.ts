import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { legacyMediaSource, MEDIA_BASE } from "./media-url";

// Store only verification receipts, never credentials or raw user metadata.
// A new deployment can use the same index without mutating Auth or Postgres.
export function mediaId(value: string | Uint8Array): string {
  return createHash("sha256").update(value).digest("hex");
}

export function receiptPath(ref: string): string {
  return path.join(process.cwd(), ".data", "r2-images-v1", mediaId(ref) + ".json");
}

export function objectKey(ref: string, digest: string, thumbnail: boolean): string {
  if (!legacyMediaSource(ref) || typeof digest !== "string" || !/^[a-f0-9]{64}$/.test(digest)) {
    throw new Error("Invalid media entry");
  }
  if (thumbnail && !ref.includes("/avatars/")) throw new Error("Only avatars have thumbnails");
  const ext = thumbnail ? ".thumb.webp" : path.extname(ref);
  return `stylekit-media/v1/${mediaId(ref)}/${digest}${ext}`;
}

export interface ImageReceipt {
  original: string;
  thumbnail?: string;
}

export async function readReceipt(ref: string): Promise<ImageReceipt> {
  const data: ImageReceipt = JSON.parse(await readFile(receiptPath(ref), "utf8"));
  objectKey(ref, data.original, false);
  if (data.thumbnail !== undefined) objectKey(ref, data.thumbnail, true);
  if (ref.startsWith("r2/") && !data.thumbnail) throw new Error("Missing R2 thumbnail");
  return data;
}

export async function verifiedMediaUrl(ref: string): Promise<string | null> {
  if (!legacyMediaSource(ref)) return null;
  try {
    const receipt = await readReceipt(ref);
    // A changed QR image must never reuse the old payment destination.
    if (ref.startsWith("local/")) {
      const file = path.join(process.cwd(), "public", ref.slice("local/".length));
      if (mediaId(await readFile(file)) !== receipt.original) return null;
    }
    const thumbnail = ref.includes("/avatars/") && !!receipt.thumbnail;
    return MEDIA_BASE + objectKey(ref, thumbnail ? receipt.thumbnail! : receipt.original, thumbnail);
  } catch {
    // Missing or invalid receipts leave the old source in service.
    return null;
  }
}
