import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { compressAvatar } from "./avatar-image";

const small = () => sharp({
  create: { width: 80, height: 48, channels: 4, background: "#5f328480" },
});

describe("compressAvatar", () => {
  it("applies EXIF orientation before resizing, then strips metadata", async () => {
    const input = await sharp({
      create: { width: 480, height: 960, channels: 3, background: "#5f3284" },
    }).jpeg().withMetadata({ orientation: 6 }).toBuffer();
    const output = await compressAvatar(input, "image/jpeg");
    const metadata = await sharp(output).metadata();
    expect(metadata).toMatchObject({ format: "webp", width: 256, height: 128 });
    expect(metadata.exif).toBeUndefined();
    expect(metadata.orientation).toBeUndefined();
  });

  it.each(["png", "webp"] as const)("keeps transparency without enlarging a small %s", async (format) => {
    const input = await small()[format]().toBuffer();
    const image = sharp(await compressAvatar(input, "image/" + format));
    expect(await image.metadata()).toMatchObject({ format: "webp", width: 80, height: 48, hasAlpha: true });
    expect((await image.raw().toBuffer())[3]).toBe(128);
  });

  it("caps noisy translucent output at 100 KB even when one encode would be too large", async () => {
    const pixels = randomBytes(256 * 256 * 4);
    const input = await sharp(pixels, { raw: { width: 256, height: 256, channels: 4 } }).png().toBuffer();
    const output = await compressAvatar(input);
    expect(output.length).toBeLessThanOrEqual(100_000);
    const metadata = await sharp(output).metadata();
    expect(metadata.format).toBe("webp");
    expect(metadata.width).toBeLessThanOrEqual(256);
  });

  it("rejects a forged MIME type, unsupported format, and broken compressed data", async () => {
    const png = await small().png().toBuffer();
    await expect(compressAvatar(png, "image/jpeg")).rejects.toThrow();
    await expect(compressAvatar(await small().gif().toBuffer())).rejects.toThrow();
    await expect(compressAvatar(png.subarray(0, png.length / 2))).rejects.toThrow();
  });

  it("rejects input dimensions before decoding an oversized image", async () => {
    const huge = await sharp({
      create: { width: 9000, height: 2, channels: 3, background: "#202020" },
    }).png().toBuffer();
    await expect(compressAvatar(huge)).rejects.toThrow();
  });

  it("does not silently extract a still from an animation", async () => {
    const twoFrames = Buffer.concat([Buffer.alloc(16 * 16 * 3, 255), Buffer.alloc(16 * 16 * 3)]);
    const webp = await sharp(twoFrames, { raw: { width: 16, height: 32, pageHeight: 16, channels: 3 } })
      .webp({ loop: 0, delay: [50, 50] }).toBuffer();
    expect((await sharp(webp).metadata()).pages).toBe(2);
    await expect(compressAvatar(webp)).rejects.toThrow();
    const png = await small().png().toBuffer();
    const control = Buffer.from("000000086163544c0000000200000000f38d9370", "hex");
    const apng = Buffer.concat([png.subarray(0, 33), control, png.subarray(33)]);
    await expect(compressAvatar(apng)).rejects.toThrow();
  });
});
