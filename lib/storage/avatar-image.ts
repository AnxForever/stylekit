import sharp from "sharp";

export const MAX_AVATAR_INPUT_BYTES = 5 * 1024 * 1024;
const MAX_OUTPUT_BYTES = 100_000;
const MAX_INPUT_PIXELS = 16_000_000;
const MAX_INPUT_EDGE = 8192;
const MAX_OUTPUT_EDGE = 256;

// Reject other loaders (including SVG) before asking sharp to parse a header.
function avatarFormat(input: Buffer) {
  if (input.toString("hex", 0, 3) === "ffd8ff") return "jpeg";
  if (input.toString("hex", 0, 8) === "89504e470d0a1a0a") return "png";
  if (input.toString("latin1", 0, 4) === "RIFF" && input.toString("latin1", 8, 12) === "WEBP") return "webp";
  return null;
}

// libvips can expose an animated PNG as a single page. Look for its
// animation control chunk before the first image data chunk.
function hasAnimationControl(input: Buffer): boolean {
  for (let offset = 8; offset + 12 <= input.length; offset += input.readUInt32BE(offset) + 12) {
    const type = input.toString("latin1", offset + 4, offset + 8);
    if (type === "acTL") return true;
    if (type === "IDAT") break;
  }
  return false;
}

/** Convert a single still image to a bounded, auto-oriented, metadata-free WebP. */
export async function compressAvatar(input: Buffer, mimeType?: string): Promise<Buffer> {
  if (!input.length || input.length > MAX_AVATAR_INPUT_BYTES) throw new Error("Invalid avatar size");
  const expected = avatarFormat(input);
  if (!expected || (mimeType !== undefined && mimeType !== `image/${expected}`)) {
    throw new Error("Unsupported avatar format");
  }
  const image = sharp(input, { limitInputPixels: MAX_INPUT_PIXELS, failOn: "warning" });
  const { format, width, height, pages } = await image.metadata();
  if (
    format !== expected ||
    width > MAX_INPUT_EDGE || height > MAX_INPUT_EDGE ||
    (pages ?? 1) !== 1 || (format === "png" && hasAnimationControl(input))
  ) {
    throw new Error("Unsupported avatar image");
  }

  // Decode once. A high-entropy alpha channel can exceed the byte limit
  // at full resolution even when the RGB channels are lossy.
  const { data, info } = await image.autoOrient()
    .resize(MAX_OUTPUT_EDGE, MAX_OUTPUT_EDGE, { fit: "inside", withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (const edge of [MAX_OUTPUT_EDGE, 192, 128]) {
    const webp = await sharp(data, { raw: info })
      .resize(edge, edge, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    if (webp.length <= MAX_OUTPUT_BYTES) return webp;
  }
  throw new Error("Avatar exceeds the encoded size limit");
}
