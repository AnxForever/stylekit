import { describe, expect, it } from "vitest";
import {
  getAvatarImageSrc,
  getPublicAvatarUrl,
  isAllowedAvatarHostname,
  shouldProxyAvatarHostname,
} from "@/lib/avatar";

describe("avatar helpers", () => {
  it("maps old uploads once and keeps new R2 uploads direct", () => {
    const id = "11111111-1111-4111-8111-111111111111";
    const key = `avatars/${id}/avatar.png?v=123`;
    const source = `https://ktconteogvofbwetnmlz.supabase.co/storage/v1/object/public/${key}`;
    const display = `/api/media/supabase/${key}`;
    expect(getPublicAvatarUrl(source)).toBe(display);
    expect(getAvatarImageSrc(source)).toBe(display);
    expect(getAvatarImageSrc(display)).toBe(display);
    expect(getAvatarImageSrc(`https://assets.anxforever.cn/${key}`)).toBe(`/api/media/r2/${key}`);
    const current = `https://assets.anxforever.cn/avatars/${id}/avatar-${id}.webp`;
    expect(getAvatarImageSrc(current)).toBe(current);
  });

  it("keeps external avatars direct in API responses and omits absent values", () => {
    const url = "https://avatars.githubusercontent.com/u/1?v=4";
    expect(getPublicAvatarUrl(url)).toBe(url);
    expect(getPublicAvatarUrl("")).toBeNull();
    expect(getPublicAvatarUrl(null)).toBeNull();
    expect(getPublicAvatarUrl({})).toBeNull();
  });

  it("recognizes supported avatar hosts", () => {
    expect(isAllowedAvatarHostname("avatars.githubusercontent.com")).toBe(true);
    expect(isAllowedAvatarHostname("linux.do")).toBe(true);
    expect(isAllowedAvatarHostname("cdn.linux.do")).toBe(true);
    expect(isAllowedAvatarHostname("example.com")).toBe(false);
  });

  it("only proxies hosts the server can fetch reliably", () => {
    expect(shouldProxyAvatarHostname("avatars.githubusercontent.com")).toBe(true);
    expect(shouldProxyAvatarHostname("secure.gravatar.com")).toBe(true);
    expect(shouldProxyAvatarHostname("linux.do")).toBe(false);
  });

  it("proxies supported external avatar urls", () => {
    expect(
      getAvatarImageSrc("https://avatars.githubusercontent.com/u/1?v=4")
    ).toBe(
      "/api/avatar?url=https%3A%2F%2Favatars.githubusercontent.com%2Fu%2F1%3Fv%3D4"
    );
  });

  it("proxies Linux DO CDN avatar urls", () => {
    expect(
      getAvatarImageSrc(
        "https://cdn.ldstatic.com/user_avatar/linux.do/anxforever/288/1837622_2.png"
      )
    ).toBe(
      "/api/avatar?url=https%3A%2F%2Fcdn.ldstatic.com%2Fuser_avatar%2Flinux.do%2Fanxforever%2F288%2F1837622_2.png"
    );
  });

  it("leaves local avatar urls untouched", () => {
    expect(getAvatarImageSrc("/avatar.png")).toBe("/avatar.png");
  });

  it("keeps linuxdo avatars direct", () => {
    expect(
      getAvatarImageSrc("https://linux.do/user_avatar/linux.do/example/288/1_2.png")
    ).toBe("https://linux.do/user_avatar/linux.do/example/288/1_2.png");
  });

  it("leaves unknown external urls untouched", () => {
    expect(getAvatarImageSrc("https://example.com/avatar.png")).toBe(
      "https://example.com/avatar.png"
    );
  });
});
