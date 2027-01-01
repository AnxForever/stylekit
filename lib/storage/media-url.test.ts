import { describe, expect, it } from "vitest";
import {
  isManagedAvatarUrl,
  legacyMediaSource,
  migratedAvatarSrc,
  supportImageSrc,
} from "./media-url";

const supabase = "https://ktconteogvofbwetnmlz.supabase.co/storage/v1/object/public/";
const r2 = "https://assets.anxforever.cn/";
const id = "11111111-1111-4111-8111-111111111111";
const avatar = `avatars/${id}/avatar.jpg`;
const receipt = `support-acknowledgments/acknowledgments/${id}.png`;

describe("historical avatar URLs", () => {
  it.each([
    [supabase, "supabase", avatar, ""],
    [supabase, "supabase", avatar, "?v=1234"],
    [r2, "r2", avatar.replace(".jpg", ".png"), "?v=0"],
    [r2, "r2", avatar.replace(".jpg", ".webp"), ""],
  ])("round-trips %s as %s with path %s%s", (base, origin, path, version) => {
    const url = base + path + version;
    const ref = origin + "/" + path;
    const display = "/api/media/" + ref + version;
    expect(isManagedAvatarUrl(url)).toBe(true);
    expect(migratedAvatarSrc(url)).toBe(display);
    expect(migratedAvatarSrc(display)).toBe(display);
    expect(legacyMediaSource(ref)).toBe(base + path);
  });

  it("leaves immutable R2 uploads direct while recognizing them as managed", () => {
    const url = `${r2}avatars/${id}/avatar-22222222-2222-4222-8222-222222222222.webp`;
    expect(isManagedAvatarUrl(url)).toBe(true);
    expect(migratedAvatarSrc(url)).toBe(url);
  });

  it.each([
    supabase.replace("/public/", "/sign/") + avatar + "?token=example",
    supabase.replace("ktconteogvofbwetnmlz", "unrelated") + avatar,
    r2 + avatar + "?v=1&token=example",
    r2 + avatar + "?v=1.2",
    r2 + avatar + "?v=123456789012345678901",
    r2 + avatar + "#fragment",
    r2 + avatar.replace(id, "not-a-uuid"),
    r2 + avatar.replace(id, "../" + id),
    "https://assets.anxforever.cn.example.org/" + avatar,
    "https://assets.anxforever.cn@example.org/" + avatar,
    "http://assets.anxforever.cn/" + avatar,
    "https://avatars.githubusercontent.com/u/1?v=4",
  ])("leaves unrelated or unsupported URLs alone: %s", (url) => {
    expect(migratedAvatarSrc(url)).toBe(url);
    expect(isManagedAvatarUrl(url)).toBe(false);
  });
});

describe("support media", () => {
  it.each([
    [supabase + receipt, "supabase/" + receipt],
    ...["receipts/one.jpeg", "acknowledgments/abc-2.webp", "thank-you/old.gif",
      "alipay-qr.png", "wechat-qr.png"].map((file) => ["/support/" + file, "local/support/" + file]),
  ])("maps %s and resolves the original source", (source, ref) => {
    const display = "/api/media/" + ref;
    expect(supportImageSrc(source)).toBe(display);
    expect(supportImageSrc(display)).toBe(display);
    expect(legacyMediaSource(ref)).toBe(source);
  });

  it.each([
    r2 + receipt,
    supabase + receipt + "?token=example",
    supabase + avatar,
    "/support/other-qr.png",
    "/support/receipts/nested/image.png",
    "/support/receipts/image.svg",
    "//example.org/support/wechat-qr.png",
  ])("leaves other image paths alone: %s", (url) => {
    expect(supportImageSrc(url)).toBe(url);
  });

  it.each([
    "local/support/receipts/../wechat-qr.png",
    "local/support/receipts/%2e%2e%2fwechat-qr.png",
    "local/support/receipts/a\\b.png",
    "local/support/receipts/a.png\n",
    "local/support/wechat-qr.png?token=example",
    "r2/" + receipt,
    "r2/" + avatar + "#other",
    "supabase/" + avatar + "?v=2",
    "other/" + avatar,
  ])("rejects invalid references before resolving a file: %s", (ref) => {
    expect(legacyMediaSource(ref)).toBeNull();
  });
});
