// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProfileContent } from "@/app/profile/_content";
import { getStyleMetaBySlug } from "@/lib/styles/meta";

const auth = vi.hoisted(() => ({
  user: { id: "creator", user_metadata: {
    display_name: "小明",
    avatar_url: "https://cdn.example/avatars/creator/avatar-15a3c578-2f2e-4bc9-91e5-22feb1ed9968.webp",
  } },
  updateProfile: vi.fn(),
}));
vi.mock("@/lib/auth/use-user", () => ({ useUser: () => auth }));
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
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  auth.updateProfile.mockReset();
  auth.user.id = "creator";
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

function editProfile() {
  const view = render(<ProfileContent allStyles={[]} />);
  fireEvent.click(screen.getByRole("button", { name: "profile.editProfile" }));
  return view;
}

it("saves a nickname without sending an old avatar or requesting deletion", async () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  auth.updateProfile.mockResolvedValue(auth.user);
  editProfile();
  fireEvent.change(screen.getByLabelText("profile.displayName"), { target: { value: "New" } });
  fireEvent.click(screen.getByRole("button", { name: "profile.save" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(auth.updateProfile).toHaveBeenCalledWith({ displayName: "New" });
  expect(request).not.toHaveBeenCalled();
});

it("clears the profile avatar without deleting images saved on past submissions", async () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  auth.updateProfile.mockResolvedValue({ ...auth.user, user_metadata: { avatar_url: "" } });
  editProfile();
  fireEvent.click(screen.getByRole("button", { name: "profile.removeAvatar" }));
  fireEvent.click(screen.getByRole("button", { name: "profile.save" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(auth.updateProfile).toHaveBeenCalledWith({ avatarUrl: "" });
  expect(request).not.toHaveBeenCalled();
});

it.each(["success", "failure"])("retains the previous avatar after upload and profile save %s", async (outcome) => {
  const avatarUrl = "https://cdn.example/avatars/creator/avatar-d564b7ba-4951-4831-baaa-ae909a491822.webp";
  const request = vi.fn().mockResolvedValue(Response.json({ avatarUrl }));
  vi.stubGlobal("fetch", request);
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:preview");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  if (outcome === "failure") {
    auth.updateProfile.mockRejectedValue(new Error("Save failed"));
  } else {
    auth.updateProfile.mockResolvedValue({ ...auth.user, user_metadata: { avatar_url: avatarUrl } });
  }
  editProfile();
  const file = new File(["image"], "avatar.jpg", { type: "image/jpeg" });
  fireEvent.change(screen.getByLabelText("profile.chooseAvatar"), { target: { files: [file] } });
  fireEvent.click(screen.getByRole("button", { name: "profile.save" }));
  if (outcome === "failure") {
    expect(await screen.findByRole("alert")).toHaveTextContent("Save failed");
  } else {
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  }
  expect(auth.updateProfile).toHaveBeenCalledWith({ avatarUrl });
  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith("/api/profile/avatar", expect.objectContaining({
    method: "POST",
    headers: { "x-stylekit-expected-user": "creator" },
  }));
});

it("does not offer to save another account's profile draft after switching users", () => {
  const view = editProfile();
  auth.user.id = "second";
  view.rerender(<ProfileContent allStyles={[]} />);
  expect(screen.queryByRole("dialog")).toBeNull();
});
