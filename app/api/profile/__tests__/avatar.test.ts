import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DELETE, POST } from "../avatar/route";
import { buildIdentityFromAuthData, toCommentOutput } from "@/lib/community/comment-records";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(), upload: vi.fn(), remove: vi.fn(),
}));
vi.mock("@/lib/auth/supabase-server", () => ({
  getAuthServerClient: async () => ({ auth: { getUser: mocks.getUser } }),
}));
vi.mock("@/lib/storage/r2", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/storage/r2")>(),
  isR2StorageConfigured: () => true,
  getR2Config: () => ({ publicBaseUrl: "https://cdn.example" }),
  putR2Object: mocks.upload,
  deleteR2Objects: mocks.remove,
}));

const endpoint = "https://www.stylekit.top/api/profile/avatar";
const oldUrl = "https://cdn.example/avatars/user-1/avatar.png?v=1";
const newUrl = "https://cdn.example/avatars/user-1/avatar.jpg";

function profile(avatarUrl: string) {
  const user = { id: "user-1", user_metadata: { avatar_url: avatarUrl } };
  mocks.getUser.mockResolvedValue({ data: { user }, error: null });
}

function upload() {
  const form = new FormData();
  form.set("file", new File(["image"], "avatar.jpg", { type: "image/jpeg" }));
  return POST(new Request(endpoint, { method: "POST", body: form }));
}

function cleanup() {
  return DELETE(new Request(endpoint + "?stale=1", { method: "DELETE" }));
}

beforeEach(() => {
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
  profile(oldUrl);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

describe("profile avatar changes", () => {
  it("keeps the old object when uploading a replacement fails", async () => {
    mocks.upload.mockRejectedValue(new Error("storage unavailable"));
    expect((await upload()).status).toBe(502);
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("only removes obsolete objects after the profile points to the new avatar", async () => {
    mocks.upload.mockResolvedValue(newUrl);
    const result = await upload();
    const { avatarUrl } = await result.json();
    expect(avatarUrl).toMatch(/^https:\/\/cdn\.example\/avatars\/user-1\/avatar\.jpg\?v=\d+$/);
    expect(mocks.remove).not.toHaveBeenCalled();
    profile(avatarUrl);
    expect((await cleanup()).status).toBe(200);
    expect(mocks.remove).toHaveBeenCalledWith(["avatars/user-1/avatar.png", "avatars/user-1/avatar.webp"]);
  });

  it("does not remove a replacement if cleanup for an earlier removal arrives late", async () => {
    profile(newUrl);
    await cleanup();
    expect(mocks.remove.mock.calls[0][0]).not.toContain("avatars/user-1/avatar.jpg");
  });

  it.each(["https://cdn.example/avatars/user-2/avatar.png", "https://cdn.example/%zz"])(
    "rejects an untrusted saved path %s", async (avatarUrl) => {
      profile(avatarUrl);
      expect((await cleanup()).status).toBe(409);
      expect(mocks.remove).not.toHaveBeenCalled();
    },
  );

  it("rejects cross-origin deletion before reading the profile", async () => {
    const request = new Request(endpoint, { method: "DELETE", headers: { origin: "https://other.example" } });
    expect((await DELETE(request)).status).toBe(403);
    expect(mocks.getUser).not.toHaveBeenCalled();
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("distinguishes avatar removal from a missing profile lookup for old comments", async () => {
    const row = { user_id: "user-1", avatar_url: oldUrl };
    const removed = buildIdentityFromAuthData("user-1", { avatar_url: "" }, {});
    expect(toCommentOutput(row, removed).avatar_url).toBeNull();
    expect(toCommentOutput(row, null).avatar_url).toBe(oldUrl);
    profile("");
    expect((await cleanup()).status).toBe(200);
    expect(mocks.remove).toHaveBeenCalledWith([
      "avatars/user-1/avatar.jpg", "avatars/user-1/avatar.png", "avatars/user-1/avatar.webp",
    ]);
  });
});
