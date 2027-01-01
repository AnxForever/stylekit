import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mediaId, objectKey, receiptPath, verifiedMediaUrl } from "./media-index";

const readFile = vi.hoisted(() => vi.fn());
vi.mock("node:fs/promises", () => ({ readFile }));

const id = "11111111-1111-4111-8111-111111111111";
const avatar = `supabase/avatars/${id}/avatar.jpg`;
const image = `supabase/support-acknowledgments/acknowledgments/${id}.png`;
const qr = "local/support/wechat-qr.png";
const original = mediaId("test image");
const thumbnail = mediaId("test thumbnail");
const cdn = "https://assets.anxforever.cn/stylekit-media/v1/";

beforeEach(() => {
  readFile.mockReset();
});

describe("migration keys", () => {
  it("isolates the same avatar on distinct origins and keeps user IDs out of the key", () => {
    const r2 = avatar.replace("supabase/", "r2/");
    expect(mediaId(Buffer.from(avatar))).toBe(mediaId(avatar));
    expect(mediaId(avatar)).toMatch(/^[a-f0-9]{64}$/);
    expect(receiptPath(avatar)).toBe(path.join(process.cwd(), ".data", "r2-images-v1", mediaId(avatar) + ".json"));
    expect(receiptPath(r2)).not.toBe(receiptPath(avatar));
    expect(objectKey(avatar, original, false)).toBe(`stylekit-media/v1/${mediaId(avatar)}/${original}.jpg`);
    expect(objectKey(r2, original, false)).not.toBe(objectKey(avatar, original, false));
  });

  it("rejects unknown paths, invalid digests and thumbnails of payment images", () => {
    expect(() => objectKey("../avatar.jpg", original, false)).toThrow();
    expect(() => objectKey(avatar, original.slice(1), false)).toThrow();
    expect(() => objectKey(avatar, "g".repeat(64), false)).toThrow();
    expect(() => objectKey(qr, thumbnail, true)).toThrow();
  });
});

describe("verified migration receipts", () => {
  it("prefers a thumbnail but accepts original-only Supabase avatar receipts", async () => {
    readFile.mockResolvedValueOnce(JSON.stringify({ original, thumbnail }))
      .mockResolvedValueOnce(JSON.stringify({ original }));
    await expect(verifiedMediaUrl(avatar)).resolves.toBe(`${cdn}${mediaId(avatar)}/${thumbnail}.thumb.webp`);
    await expect(verifiedMediaUrl(avatar)).resolves.toBe(`${cdn}${mediaId(avatar)}/${original}.jpg`);
    expect(readFile).toHaveBeenCalledWith(receiptPath(avatar), "utf8");
  });

  it("uses R2 thumbnails only with both valid digests", async () => {
    const ref = avatar.replace("supabase/", "r2/");
    readFile.mockResolvedValueOnce(JSON.stringify({ original, thumbnail }))
      .mockResolvedValueOnce(JSON.stringify({ original }));
    await expect(verifiedMediaUrl(ref)).resolves.toBe(`${cdn}${mediaId(ref)}/${thumbnail}.thumb.webp`);
    await expect(verifiedMediaUrl(ref)).resolves.toBeNull();
  });

  it("never reads files for an invalid reference", async () => {
    await expect(verifiedMediaUrl("local/support/../image.png")).resolves.toBeNull();
    expect(readFile).not.toHaveBeenCalled();
  });

  it.each([
    [avatar, "{"],
    [avatar, "null"],
    [avatar, JSON.stringify({ thumbnail })],
    [avatar, JSON.stringify({ original: "invalid", thumbnail })],
    [avatar, JSON.stringify({ original, thumbnail: "invalid" })],
    [avatar, JSON.stringify({ original, thumbnail: [thumbnail] })],
    [image, JSON.stringify({ original: [original] })],
    [image, JSON.stringify({ original, thumbnail })],
    [image, JSON.stringify({ original: "https://example.org/remote.png" })],
  ])("ignores corrupt receipts for %s: %s", async (ref, data) => {
    readFile.mockResolvedValueOnce(data);
    await expect(verifiedMediaUrl(ref)).resolves.toBeNull();
  });

  it("checks the current local QR code on every lookup, including after replacement or deletion", async () => {
    const data = JSON.stringify({ original });
    readFile.mockResolvedValueOnce(data).mockResolvedValueOnce(Buffer.from("test image"))
      .mockResolvedValueOnce(data).mockResolvedValueOnce(Buffer.from("new image"))
      .mockResolvedValueOnce(data).mockRejectedValueOnce(new Error("missing"));
    await expect(verifiedMediaUrl(qr)).resolves.toBe(`${cdn}${mediaId(qr)}/${original}.png`);
    expect(readFile).toHaveBeenCalledWith(path.join(process.cwd(), "public", "support", "wechat-qr.png"));
    await expect(verifiedMediaUrl(qr)).resolves.toBeNull();
    await expect(verifiedMediaUrl(qr)).resolves.toBeNull();
  });
});
