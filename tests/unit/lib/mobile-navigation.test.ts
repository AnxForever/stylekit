import { describe, expect, it } from "vitest";

import { isMobileBottomNavVisible } from "@/lib/mobile-navigation";

describe("mobile bottom navigation visibility", () => {
  it("keeps the four primary destinations available through the bottom tabs", () => {
    expect(isMobileBottomNavVisible("/zh")).toBe(true);
    expect(isMobileBottomNavVisible("/en/styles/editorial")).toBe(true);
    expect(isMobileBottomNavVisible("/templates/saas")).toBe(true);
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

  it("matches route segments without hiding similarly named public routes", () => {
    expect(isMobileBottomNavVisible("/administrator")).toBe(true);
    expect(isMobileBottomNavVisible("/workspaces")).toBe(true);
    expect(isMobileBottomNavVisible("/experiment-gallery")).toBe(true);
  });

  it.each(["", "/en", "/zh"])("leaves the %s directory and unrelated demos alone", (prefix) => {
    for (const slug of ["yohaku-blog", "brutal-landing", "technical-profile", "chat-messaging"]) {
      expect(isMobileBottomNavVisible(`${prefix}/templates/${slug}/`)).toBe(false);
    }
    expect(isMobileBottomNavVisible(`${prefix}/templates/technical-profile/notes/example`)).toBe(false);
    expect(isMobileBottomNavVisible(`${prefix}/templates/`)).toBe(true);
    expect(isMobileBottomNavVisible(`${prefix}/templates/chat-messaging-extra`)).toBe(true);
  });
});
