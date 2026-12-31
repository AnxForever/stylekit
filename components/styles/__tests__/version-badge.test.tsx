// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { VersionBadge } from "../version-badge";

vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ t: (key: string) => key }),
}));
afterEach(cleanup);

it("only offers a changelog when there are documented releases", () => {
  const { rerender } = render(<VersionBadge version="1.0.0" changelog={[]} />);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  const entry = { version: "1.2.3", date: "2025-10-02", changes: ["Updated colors"] };
  rerender(<VersionBadge version="1.2.3" changelog={[entry]} />);
  fireEvent.click(screen.getByRole("button", { name: /1.2.3/ }));
  expect(screen.getByText(entry.date)).toBeInTheDocument();
  expect(screen.getByText(entry.changes[0])).toBeInTheDocument();
});
