// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProfileContent } from "@/app/profile/_content";
import { getStyleMetaBySlug } from "@/lib/styles/meta";

vi.mock("@/lib/auth/use-user", () => ({
  useUser: () => ({ user: { id: "creator", user_metadata: { display_name: "小明" } } }),
}));
vi.mock("@/lib/favorites/context", () => ({ useFavorites: () => ({ favorites: [] }) }));
vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ locale: "zh", t: (key: string) => key }),
}));
vi.mock("@/components/effects/editorial-aura-frame", () => ({
  EditorialAuraFrame: ({ children }: { children: React.ReactNode }) => children,
}));
vi.mock("@/components/style-preview/style-cover-preview", () => ({ StyleCoverPreview: () => null }));
vi.mock("@/lib/swr", () => ({
  useProfileComments: () => ({}),
  useProfileRatings: () => ({}),
  useProfileTitle: () => ({}),
  useProfileSubmissions: () => ({
    data: { submissions: [
      { id: "1", slug: "neo-brutalist", name: "Curated", status: "approved" },
      { id: "2", slug: "community-only", name: "Community", status: "approved" },
      { id: "3", slug: "under-review", name: "Draft", status: "pending" },
      { id: "4", slug: "rejected", name: "Rejected", status: "rejected" },
    ] },
  }),
}));

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/profile");
});

it("links only approved submissions, using the correct localized public route", () => {
  render(<ProfileContent allStyles={[getStyleMetaBySlug("neo-brutalist")!]} />);
  fireEvent.click(screen.getByRole("tab", { name: /profile.statsSubmissions/ }));
  expect(screen.getByRole("link", { name: "Curated" })).toHaveAttribute("href", "/zh/styles/neo-brutalist");
  expect(screen.getByRole("link", { name: "Community" })).toHaveAttribute("href", "/zh/community/community-only");
  expect(screen.getByText("Draft").closest("a")).toBeNull();
  expect(screen.getByText("Rejected").closest("a")).toBeNull();
});
