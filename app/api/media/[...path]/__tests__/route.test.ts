import { beforeEach, describe, expect, it, vi } from "vitest";
import { mediaId, objectKey } from "@/lib/storage/media-index";
import { GET } from "../route";

const readFile = vi.hoisted(() => vi.fn());
vi.mock("node:fs/promises", () => ({ readFile }));

const supabase = "https://ktconteogvofbwetnmlz.supabase.co/storage/v1/object/public/";
const cdn = "https://assets.anxforever.cn/";
const id = "11111111-1111-4111-8111-111111111111";
const avatar = `avatars/${id}/avatar.png`;
const image = `support-acknowledgments/acknowledgments/${id}.jpg`;
const qr = "local/support/alipay-qr.png";
const original = mediaId("original");
const thumbnail = mediaId("thumbnail");

function get(ref: string, query = "") {
  return GET(new Request("https://www.stylekit.top/api/media/" + ref + query), {
    params: Promise.resolve({ path: ref.split("/") }),
  });
}

function expectRedirect(response: Response, location: string, cache: string) {
  expect(response.status).toBe(307);
  expect(response.headers.get("location")).toBe(location);
  expect(response.headers.get("cache-control")).toBe(cache);
  expect(response.headers.get("x-robots-tag")).toBe("noindex");
}

beforeEach(() => {
  readFile.mockReset();
});

describe("GET /api/media/[...path]", () => {
  it.each([
    ["supabase/" + avatar, "?v=123&token=example", supabase + avatar + "?v=123"],
    ["r2/" + avatar, "?v=12345678901234567890", cdn + avatar + "?v=12345678901234567890"],
    ["r2/" + avatar, "?v=123456789012345678901", cdn + avatar],
    ["r2/" + avatar, "?v=1%26redirect%3Dother", cdn + avatar],
    ["supabase/" + image, "?v=123", supabase + image],
    [qr, "?v=123", "/support/alipay-qr.png"],
  ])("falls back without caching or forwarding arbitrary query parameters: %s%s", async (ref, query, source) => {
    readFile.mockRejectedValueOnce(new Error("receipt not found"));
    expectRedirect(await get(ref, query), source, "no-store");
  });

  it("keeps a legacy image available when its migration record is damaged", async () => {
    readFile.mockResolvedValueOnce("invalid json");
    expectRedirect(await get("supabase/" + avatar, "?v=2"), supabase + avatar + "?v=2", "no-store");
  });

  it("redirects verified avatars to the thumbnail and support images to the original", async () => {
    readFile.mockResolvedValueOnce(JSON.stringify({ original, thumbnail }))
      .mockResolvedValueOnce(JSON.stringify({ original }));
    const photo = "supabase/" + avatar;
    const support = "supabase/" + image;
    expectRedirect(await get(photo, "?v=2"), cdn + objectKey(photo, thumbnail, true), "public, max-age=300");
    expectRedirect(await get(support), cdn + objectKey(support, original, false), "public, max-age=300");
  });

  it("never caches QR redirects and immediately switches back on replacement", async () => {
    const receipt = JSON.stringify({ original });
    readFile.mockResolvedValueOnce(receipt).mockResolvedValueOnce(Buffer.from("original"))
      .mockResolvedValueOnce(receipt).mockResolvedValueOnce(Buffer.from("replacement"));
    expectRedirect(await get(qr), cdn + objectKey(qr, original, false), "no-store");
    expectRedirect(await get(qr), "/support/alipay-qr.png", "no-store");
  });

  it.each([
    "https://example.org/" + avatar,
    "supabase/avatars/not-a-user/avatar.jpg",
    "local/support/receipts/../alipay-qr.png",
    "local/support/receipts/%2e%2e%2falipay-qr.png",
    "local/support/other.png",
    "r2/" + image,
  ])("returns 404 before trying to load an unknown reference: %s", async (ref) => {
    const response = await get(ref);
    expect(response.status).toBe(404);
    expect(response.headers.has("location")).toBe(false);
    expect(readFile).not.toHaveBeenCalled();
  });
});
