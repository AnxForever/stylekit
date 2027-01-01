import { createHash } from "node:crypto";
import sharp from "sharp";
import { describe, expect, it, vi } from "vitest";
import { objectKey, type ImageReceipt } from "./media-index";
import { migrateImage } from "./media-migration";

const id = "429d808f-5f51-415d-abde-083bc8474ec6";
const avatar = `supabase/avatars/${id}/avatar.png`;
const existingAvatar = `r2/avatars/${id}/avatar.png`;
const acknowledgment = `supabase/support-acknowledgments/acknowledgments/${id}.png`;
const qr = "local/support/wechat-qr.png";

function digest(bytes: Buffer) {
  return createHash("sha256").update(bytes).digest("hex");
}

async function fixture(ref: string) {
  const original = await sharp({
    create: { width: 512, height: 384, channels: 4, background: "#ab243f80" },
  }).png().toBuffer();
  const file = { ref, size: original.length, mime: "image/png" };
  const objects = new Map<string, Buffer>();
  let receipt: ImageReceipt | null = null;
  const read = async (key: string): Promise<Buffer> => {
    const bytes = objects.get(key);
    if (!bytes) throw new Error("Object not found");
    return Buffer.from(bytes);
  };
  const io = {
    readSource: vi.fn(async (): Promise<Buffer> => Buffer.from(original)),
    readR2: vi.fn(read),
    readPublic: vi.fn(read),
    create: vi.fn<(key: string, body: Buffer, mime: string) => Promise<void>>(async (key, body) => {
      if (objects.has(key)) throw { $metadata: { httpStatusCode: 412 } };
      objects.set(key, Buffer.from(body));
    }),
    load: vi.fn(async () => receipt),
    publish: vi.fn(async (next: ImageReceipt) => { receipt = next; }),
  };
  return { original, file, objects, io };
}

describe("migrateImage", () => {
  it.each([avatar, existingAvatar])("preserves the original and publishes a verified WebP thumbnail for %s", async (ref) => {
    const { original, file, objects, io } = await fixture(ref);
    await expect(migrateImage(file, io)).resolves.toBe("migrated");
    expect(io.publish).toHaveBeenCalledTimes(1);
    const receipt = io.publish.mock.calls[0][0];
    expect(receipt.original).toBe(digest(original));
    const originalKey = objectKey(ref, receipt.original, false);
    if (ref === existingAvatar) {
      expect(objects.has(originalKey)).toBe(false);
      expect(objects.size).toBe(1);
    } else {
      expect(objects.get(originalKey)).toEqual(original);
      expect(objects.size).toBe(2);
    }
    expect(receipt.thumbnail).toBeDefined();
    const thumbnailKey = objectKey(ref, receipt.thumbnail!, true);
    const thumbnail = objects.get(thumbnailKey)!;
    expect(digest(thumbnail)).toBe(receipt.thumbnail);
    expect(await sharp(thumbnail).metadata()).toMatchObject({ format: "webp", width: 256, height: 192 });
    expect(io.create).toHaveBeenCalledWith(thumbnailKey, thumbnail, "image/webp");
    expect(io.readR2).toHaveBeenCalledWith(thumbnailKey);
    expect(io.readPublic).toHaveBeenCalledWith(thumbnailKey);
  });

  it.each([acknowledgment, qr])("copies %s byte for byte without resizing or re-encoding", async (ref) => {
    const { original, file, objects, io } = await fixture(ref);
    await expect(migrateImage(file, io)).resolves.toBe("migrated");
    const key = objectKey(ref, digest(original), false);
    expect(io.create).toHaveBeenCalledTimes(1);
    expect(io.create).toHaveBeenCalledWith(key, original, "image/png");
    expect(objects.get(key)).toEqual(original);
    expect(io.publish).toHaveBeenCalledWith({ original: digest(original) });
  });

  it("verifies an existing receipt without downloading the Supabase image again", async () => {
    const { file, io } = await fixture(avatar);
    await migrateImage(file, io);
    vi.clearAllMocks();
    io.readSource.mockRejectedValue(new Error("Supabase quota exhausted"));
    await expect(migrateImage(file, io)).resolves.toBe("verified");
    expect(io.readSource).not.toHaveBeenCalled();
    expect(io.readR2).toHaveBeenCalledTimes(2);
    expect(io.readPublic).toHaveBeenCalledTimes(2);
    expect(io.create).not.toHaveBeenCalled();
    expect(io.publish).not.toHaveBeenCalled();
  });

  it("leaves a large historical avatar intact when it exceeds the new upload pixel limit", async () => {
    const { file, io, objects } = await fixture(avatar);
    const width = 4001;
    const height = 4000;
    const large = await sharp(Buffer.alloc(width * height), { raw: { width, height, channels: 1 } })
      .toColourspace("b-w").png({ compressionLevel: 1 }).toBuffer();
    io.readSource.mockResolvedValue(large);
    const etag = '"' + createHash("md5").update(large).digest("hex") + '"';
    await expect(migrateImage({ ...file, size: large.length, etag }, io)).resolves.toBe("migrated");
    const key = objectKey(avatar, digest(large), false);
    expect(io.create).toHaveBeenCalledTimes(1);
    expect(objects.get(key)?.equals(large)).toBe(true);
    expect(io.publish).toHaveBeenCalledWith({ original: digest(large) });
  });

  it.each([
    { size: 1 },
    { etag: "0".repeat(32) },
    { mime: "image/jpeg" },
  ])("refuses inconsistent source metadata %j before writing anything", async (changes) => {
    const { file, io } = await fixture(avatar);
    await expect(migrateImage({ ...file, ...changes }, io)).rejects.toThrow();
    expect(io.create).not.toHaveBeenCalled();
    expect(io.publish).not.toHaveBeenCalled();
  });

  it("does not publish a partially verified pair if only the public thumbnail was corrupted", async () => {
    const { file, io, original } = await fixture(avatar);
    io.readPublic.mockResolvedValue(original);
    await expect(migrateImage(file, io)).rejects.toThrow();
    expect(io.create).toHaveBeenCalledTimes(2);
    expect(io.publish).not.toHaveBeenCalled();
  });

  it.each(["readR2", "readPublic"] as const)("does not publish if %s returns the wrong bytes", async (method) => {
    const { file, io } = await fixture(avatar);
    io[method].mockResolvedValue(Buffer.alloc(file.size));
    await expect(migrateImage(file, io)).rejects.toThrow();
    expect(io.publish).not.toHaveBeenCalled();
  });

  it("propagates a source 402 without uploading or publishing anything", async () => {
    const { file, io } = await fixture(avatar);
    io.readSource.mockRejectedValue(new Error("HTTP 402"));
    await expect(migrateImage(file, io)).rejects.toThrow(/402/);
    expect(io.create).not.toHaveBeenCalled();
    expect(io.publish).not.toHaveBeenCalled();
  });

  it("does not treat other write failures as successful uploads", async () => {
    const { file, io } = await fixture(acknowledgment);
    io.create.mockRejectedValue(new Error("HTTP 503"));
    await expect(migrateImage(file, io)).rejects.toThrow();
    expect(io.publish).not.toHaveBeenCalled();
  });

  it("resumes after a 412 only when the existing object matches the source", async () => {
    const { original, file, objects, io } = await fixture(acknowledgment);
    const key = objectKey(file.ref, digest(original), false);
    objects.set(key, Buffer.from(original));
    await expect(migrateImage(file, io)).resolves.toBe("migrated");
    expect(io.create).toHaveBeenCalledTimes(1);
    expect(io.readR2).toHaveBeenCalledWith(key);
    expect(io.readPublic).toHaveBeenCalledWith(key);
    expect(io.publish).toHaveBeenCalledWith({ original: digest(original) });
  });

  it("does not overwrite or publish a conflicting object after a 412", async () => {
    const { original, file, objects, io } = await fixture(acknowledgment);
    const key = objectKey(file.ref, digest(original), false);
    const conflict = Buffer.alloc(original.length);
    objects.set(key, conflict);
    await expect(migrateImage(file, io)).rejects.toThrow();
    expect(io.create).toHaveBeenCalledTimes(1);
    expect(objects.get(key)).toEqual(conflict);
    expect(io.publish).not.toHaveBeenCalled();
  });
});
