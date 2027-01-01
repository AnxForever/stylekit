// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, act, within } from "@testing-library/react";
import { thankYouModalConfig, type ThankYouEntry } from "@/lib/site/support";
import { getThankYouContentVersion } from "@/lib/support/thank-you-state";

const { useI18nMock } = vi.hoisted(() => ({
  useI18nMock: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  useI18n: useI18nMock,
}));

vi.mock("next/navigation", () => ({
  usePathname: () => window.location.pathname,
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

import { ThankYouModal } from "@/components/home/thank-you-modal";

function makeEntry(id: string, date: string): ThankYouEntry {
  return {
    id,
    date,
    donorLabel: { en: id, zh: id },
    receiptImage: `/support/${id}.png`,
    receiptAlt: { en: id, zh: id },
  };
}

describe("ThankYouModal", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });
  beforeEach(() => {
    window.history.replaceState({}, "", "/zh");
    window.localStorage.clear();
    document.cookie = "sk-thank-you-version=; max-age=0; path=/";
    useI18nMock.mockReturnValue({ locale: "zh" });
  });

  it("leaves a fresh homepage visit uninterrupted after the opening frame", async () => {
    render(<ThankYouModal />);
    await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows every receipt in the current batch", async () => {
    window.history.replaceState({}, "", "/zh?preview");
    render(<ThankYouModal />);
    await screen.findByRole("dialog");

    const receipts = screen.getAllByRole("figure");
    expect(receipts.length).toBeGreaterThanOrEqual(2);
    // Scope to the receipts: the notice also carries a contact link below them.
    const originalImageLinks = receipts.flatMap((figure) => within(figure).getAllByRole("link"));
    expect(originalImageLinks).toHaveLength(receipts.length);
    expect(
      originalImageLinks.every(
        (link) =>
          link.getAttribute("href") === link.querySelector("img")?.getAttribute("src") &&
          link.getAttribute("target") === "_blank" &&
          link.getAttribute("rel") === "noopener noreferrer",
      ),
    ).toBe(true);
  });

  it("routes old images and originals through media without changing the saved dismissal", async () => {
    const receipt = "support-acknowledgments/acknowledgments/11111111-1111-4111-8111-111111111111.png";
    const entry = {
      ...makeEntry("test-receipt", "2026-11-05"),
      receiptImage: `https://ktconteogvofbwetnmlz.supabase.co/storage/v1/object/public/${receipt}`,
      celebrationImage: "/support/thank-you/celebration.gif",
    };
    const originalVersion = getThankYouContentVersion([entry], thankYouModalConfig, entry);
    window.history.replaceState({}, "", "/zh?preview");
    render(<ThankYouModal entries={[entry]} />);
    await screen.findByRole("dialog");

    const link = within(screen.getByRole("figure")).getByRole("link");
    expect(link).toHaveAttribute("href", `/api/media/supabase/${receipt}`);
    expect(within(link).getByRole("img")).toHaveAttribute("src", `/api/media/supabase/${receipt}`);
    expect(screen.getByAltText("Thank you")).toHaveAttribute("src", "/api/media/local/support/thank-you/celebration.gif");
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(window.localStorage.getItem("stylekit-thank-you-dismissed-version")).toBe(originalVersion);
  });

  it("keeps the newest six receipts when the oldest is over a week old", async () => {
    window.history.replaceState({}, "", "/zh?preview");
    const entries = [
      makeEntry("donation-nov-9", "2026-11-09"),
      makeEntry("donation-nov-8", "2026-11-08"),
      makeEntry("donation-nov-7", "2026-11-07"),
      makeEntry("donation-nov-5", "2026-11-05"),
      makeEntry("donation-nov-3", "2026-11-03"),
      makeEntry("donation-nov-1", "2026-11-01"),
      makeEntry("donation-oct-25", "2026-10-25"),
    ];

    render(<ThankYouModal entries={entries} />);
    await screen.findByRole("dialog");

    const receiptLinks = screen
      .getAllByRole("figure")
      .flatMap((figure) => within(figure).getAllByRole("link"));
    expect(receiptLinks).toHaveLength(6);
    expect(receiptLinks.map((link) => link.getAttribute("href"))).toContain("/support/donation-nov-1.png");
    expect(receiptLinks.map((link) => link.getAttribute("href"))).not.toContain("/support/donation-oct-25.png");
  });

  it("opens via an explicit support link and can be closed", async () => {
    window.history.replaceState({}, "", "/zh?support=thanks");
    render(<ThankYouModal />);
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("sends supporters to the contact note on the support page", async () => {
    window.history.replaceState({}, "", "/zh?preview");
    render(<ThankYouModal />);
    await screen.findByRole("dialog");

    expect(screen.getByRole("link", { name: "给我留一句" })).toHaveAttribute(
      "href",
      "/zh/contact#supporter-contact",
    );
  });

  it("stays closed for a batch the visitor already acknowledged", async () => {
    vi.useFakeTimers();
    window.localStorage.setItem("stylekit-thank-you-seen", "donation-a");

    render(<ThankYouModal entries={[makeEntry("donation-a", "2026-11-05")]} />);
    await act(async () => {
      vi.advanceTimersByTime(1300);
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens again when a newer donation batch arrives", async () => {
    vi.useFakeTimers();
    window.localStorage.setItem("stylekit-thank-you-seen", "donation-a");

    render(
      <ThankYouModal
        entries={[makeEntry("donation-b", "2026-11-06"), makeEntry("donation-a", "2026-11-05")]}
      />
    );
    await act(async () => {
      vi.advanceTimersByTime(1300);
    });

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(window.localStorage.getItem("stylekit-thank-you-seen")).toBe("donation-b");
  });

  it("consumes an explicit request on close, preserves unrelated URL state, and can reopen explicitly", async () => {
    vi.useFakeTimers();
    const historyState = { test: "preserve-router-state" };
    const entries = [makeEntry("donation-a", "2026-11-05")];
    window.history.replaceState(historyState, "", "/zh?preview&support=thanks&utm_source=test#receipts");
    const first = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(0); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(window.location.search).toBe("?utm_source=test");
    expect(window.location.hash).toBe("#receipts");
    expect(window.history.state).toEqual(historyState);
    first.unmount();

    const next = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    window.history.replaceState(historyState, "", "/zh?support=thanks");
    next.rerender(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(0); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not reopen for changed row IDs/order but does reopen when displayed content changes", async () => {
    vi.useFakeTimers();
    const entries = [makeEntry("a", "2026-11-05"), makeEntry("b", "2026-11-05")];
    const first = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    first.unmount();
    const reordered = [...entries].reverse().map((entry) => ({ ...entry, id: "new-" + entry.id }));
    const next = render(<ThankYouModal entries={reordered} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    next.rerender(<ThankYouModal entries={[{ ...reordered[0], receiptImage: "/support/updated.png" }, reordered[1]]} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("migrates the old boolean quietly while allowing a later content update", async () => {
    vi.useFakeTimers();
    window.localStorage.setItem("stylekit-thank-you-seen", "1");
    const entry = makeEntry("donation-a", "2026-11-05");
    const view = render(<ThankYouModal entries={[entry]} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.localStorage.getItem("stylekit-thank-you-seen")).toBe("donation-a");
    expect(window.localStorage.getItem("stylekit-thank-you-dismissed-version")).toMatch(/^thank-you-v1:/);
    view.rerender(<ThankYouModal entries={[{ ...entry, receiptImage: "/support/updated.png" }]} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not announce degraded data or overwrite the last published dismissal", async () => {
    vi.useFakeTimers();
    const current = makeEntry("current", "2026-11-09");
    const view = render(<ThankYouModal entries={[current]} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    const storedVersion = window.localStorage.getItem("stylekit-thank-you-dismissed-version");
    const fallback = [makeEntry("legacy", "2026-10-28")];
    view.rerender(<ThankYouModal entries={fallback} allowAutomaticOpen={false} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    window.history.replaceState({}, "", "/zh?support=thanks");
    view.rerender(<ThankYouModal entries={fallback} allowAutomaticOpen={false} />);
    await act(async () => { vi.advanceTimersByTime(0); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(window.localStorage.getItem("stylekit-thank-you-dismissed-version")).toBe(storedVersion);
    expect(window.localStorage.getItem("stylekit-thank-you-seen")).toBe("current");
    view.rerender(<ThankYouModal entries={[current]} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shares the content dismissal across English and Chinese homepages", async () => {
    vi.useFakeTimers();
    const entries = [makeEntry("donation-a", "2026-11-05")];
    const first = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    first.unmount();

    window.history.replaceState({}, "", "/en");
    useI18nMock.mockReturnValue({ locale: "en" });
    render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not render outside the homepage when restricted", () => {
    window.history.replaceState({}, "", "/zh/styles");
    render(<ThankYouModal showOnHomepageOnly={true} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("counts an appeared notice as seen even when the site is closed without pressing X", async () => {
    vi.useFakeTimers();
    const entries = [makeEntry("donation-a", "2026-11-05")];

    const first = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    // Leaving without a close action, e.g. closing the tab.
    first.unmount();

    render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("stays closed across visits when site storage is unavailable but cookies work", async () => {
    vi.useFakeTimers();
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    const entries = [makeEntry("donation-a", "2026-11-05")];

    const first = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(document.cookie).toContain("sk-thank-you-version=");
    first.unmount();

    render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes when another tab dismisses the same content", async () => {
    vi.useFakeTimers();
    const entries = [makeEntry("donation-a", "2026-11-05")];

    const first = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(1300); });
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    const version = window.localStorage.getItem("stylekit-thank-you-dismissed-version");
    expect(version).toBeTruthy();
    first.unmount();

    window.history.replaceState({}, "", "/zh?preview");
    const second = render(<ThankYouModal entries={entries} />);
    await act(async () => { vi.advanceTimersByTime(0); });
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await act(async () => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: "stylekit-thank-you-dismissed-version",
          newValue: version,
        }),
      );
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    second.unmount();
  });
});
