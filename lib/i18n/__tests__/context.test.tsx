// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { I18nProvider, useI18n } from "../context";
import { en } from "../translations-en";

const path = vi.hoisted(() => ({ current: "/login" }));
vi.mock("next/navigation", () => ({ usePathname: () => path.current }));

function Switcher() {
  const { locale, t, setLocale } = useI18n();
  return (
    <button onClick={() => setLocale(locale === "zh" ? "en" : "zh")}>
      {locale}/{t("nav.components")}
    </button>
  );
}

const page = () => (
  <I18nProvider initialLocale="en" initialMessages={{ ...en, "nav.components": "Server copy" }}>
    <Switcher />
  </I18nProvider>
);

describe("locale dictionaries", () => {
  afterEach(() => {
    cleanup();
    path.current = "/login";
    localStorage.clear();
    document.cookie = "stylekit-locale=; path=/; max-age=0";
  });

  it("renders server copy immediately and switches both ways on a shared page", async () => {
    render(page());
    fireEvent.click(screen.getByText("en/Server copy"));
    fireEvent.click(await screen.findByText("zh/组件"));
    expect(screen.getByText("en/Server copy")).toBeTruthy();
    expect(localStorage.getItem("stylekit-locale")).toBe("en");
  });

  it("respects a stored locale, then a route prefix on navigation", async () => {
    localStorage.setItem("stylekit-locale", "zh");
    const view = render(page());
    expect(await screen.findByText("zh/组件")).toBeTruthy();
    path.current = "/en/styles";
    view.rerender(page());
    expect(screen.getByText("en/Server copy")).toBeTruthy();
    await waitFor(() => expect(localStorage.getItem("stylekit-locale")).toBe("en"));
  });
});
