import { createHash } from "node:crypto";
import sharp from "sharp";
import { compressAvatar } from "./avatar-image";
import { mediaId, objectKey, type ImageReceipt } from "./media-index";
import { legacyMediaSource } from "./media-url";

export const MAX_MEDIA_BYTES = 10 * 1024 * 1024;

export interface SourceImage {
  ref: string;
  size: number;
  mime: string;
  etag?: string;
}

interface MigrationIO {
  readSource(): Promise<Buffer>;
  readR2(key: string): Promise<Buffer>;
  readPublic(key: string): Promise<Buffer>;
  create(key: string, body: Buffer, mime: string): Promise<void>;
  load(): Promise<ImageReceipt | null>;
  publish(receipt: ImageReceipt): Promise<void>;
}

function matchSource(body: Buffer, { size, etag }: SourceImage) {
  if (body.length !== size) throw new Error("Unexpected size");
  // Supabase's single-part object ETag detects changes since listing.
  if (etag && createHash("md5").update(body).digest("hex") !== etag.replace(/^"|"$/g, "")) {
    throw new Error("Source changed");
  }
}

export async function migrateImage(file: SourceImage, io: MigrationIO) {
  const { ref, mime, size } = file;
  if (!legacyMediaSource(ref) || !Number.isSafeInteger(size) || size < 1 || size > MAX_MEDIA_BYTES) {
    throw new Error("Invalid source");
  }
  const onR2 = ref.startsWith("r2/");
  const avatar = ref.includes("/avatars/");

  async function verify(digest: string, thumb: boolean) {
    const key = objectKey(ref, digest, thumb);
    const stored = await io.readR2(key);
    if (!thumb) matchSource(stored, file);
    if (mediaId(stored) !== digest || mediaId(await io.readPublic(key)) !== digest) {
      throw new Error("Destination verification failed");
    }
  }

  async function copy(body: Buffer, thumb: boolean) {
    const digest = mediaId(body);
    const key = objectKey(ref, digest, thumb);
    try {
      await io.create(key, body, thumb ? "image/webp" : mime);
    } catch (err) {
      // Another attempt may have copied the bytes but not yet written a receipt.
      if ((err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode !== 412) throw err;
    }
    await verify(digest, thumb);
    return digest;
  }

  const previous = await io.load();
  if (previous) {
    if (onR2 || ref.startsWith("local/")) {
      if (mediaId(await io.readSource()) !== previous.original) throw new Error("Source changed");
    }
    if (!onR2) await verify(previous.original, false);
    if (previous.thumbnail) await verify(previous.thumbnail, true);
    return "verified";
  }

  const original = await io.readSource();
  matchSource(original, file);
  const { format } = await sharp(original, { limitInputPixels: 64_000_000 }).metadata();
  if (!["png", "jpeg", "webp", "gif"].includes(format) || mime !== "image/" + format) {
    throw new Error("Wrong image type");
  }

  // Preserve historical bytes. A legacy image outside the new upload limits
  // may still be served unchanged from R2 if a thumbnail cannot be created.
  const thumbnail = avatar ? await compressAvatar(original, mime).catch(() => null) : null;
  if (onR2 && !thumbnail) throw new Error("Cannot make thumbnail");
  const receipt: ImageReceipt = { original: onR2 ? mediaId(original) : await copy(original, false) };
  if (thumbnail) receipt.thumbnail = await copy(thumbnail, true);
  await io.publish(receipt);
  return "migrated";
}
