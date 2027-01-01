// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ThankYouList } from "@/components/support/thank-you-list";

vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ locale: "zh" }),
}));

afterEach(cleanup);

it.each([
  ["/support/receipts/example.jpg", "/api/media/local/support/receipts/example.jpg"],
  ["https://assets.example.com/receipt.png", "https://assets.example.com/receipt.png"],
])("uses the same source for the thumbnail and lightbox for %s", (receiptImage, displayUrl) => {
  const entry = {
    id: "receipt",
    date: "2026-11-05",
    donorLabel: { en: "Anonymous", zh: "匿名" },
    receiptImage,
  };
  render(<ThankYouList entries={[entry]} />);
  expect(screen.getByAltText("Receipt")).toHaveAttribute("src", displayUrl);
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByAltText("Receipt detail")).toHaveAttribute("src", displayUrl);
  expect(entry.receiptImage).toBe(receiptImage);
});
