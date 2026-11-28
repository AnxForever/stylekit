import { describe, expect, it } from "vitest";

import { isMobileBottomNavVisible } from "@/lib/mobile-navigation";

describe("mobile bottom navigation visibility", () => {
  it("keeps the four primary destinations available through the bottom tabs", () => {
    expect(isMobileBottomNavVisible("/zh")).toBe(true);
    expect(isMobileBottomNavVisible("/en/styles/editorial")).toBe(true);
    expect(isMobileBottomNavVisible("/templates")).toBe(true);
  });

  it("keeps mobile menu shortcuts available when the bottom tabs are suppressed", () => {
    for (const pathname of [
      "/admin",
      "/admin/users",
      "/experiments/webgl-lab",
      "/zh/validation/corporate-clean-saas",
      "/workspace/project-123",
    ]) {
      expect(isMobileBottomNavVisible(pathname)).toBe(false);
    }
  });

  it.each(["", "/en", "/zh"])("isolates template demos but keeps the %s template directory", (prefix) => {
    for (const pathname of ["/templates/saas", "/templates/yohaku-blog/about", "/templates/chat-messaging/messages/design-team/"]) {
      expect(isMobileBottomNavVisible(`${prefix}${pathname}`)).toBe(false);
    }
    expect(isMobileBottomNavVisible(`${prefix}/templates`)).toBe(true);
    expect(isMobileBottomNavVisible(`${prefix}/templates/`)).toBe(true);
    expect(isMobileBottomNavVisible(`${prefix}/templates-gallery/example`)).toBe(true);
  });

  it("matches route segments without hiding similarly named public routes", () => {
    expect(isMobileBottomNavVisible("/administrator")).toBe(true);
    expect(isMobileBottomNavVisible("/workspaces")).toBe(true);
    expect(isMobileBottomNavVisible("/experiment-gallery")).toBe(true);
  });
});
