import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sharp from "sharp";
import { DELETE, POST } from "../avatar/route";
import { buildIdentityFromAuthData, toCommentOutput } from "@/lib/community/comment-records";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(), upload: vi.fn(), remove: vi.fn(), config: vi.fn(),
}));
vi.mock("@/lib/auth/supabase-server", () => ({
  getAuthServerClient: async () => ({ auth: { getUser: mocks.getUser } }),
}));
vi.mock("@/lib/storage/r2", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/storage/r2")>(),
  getR2Config: mocks.config,
  putR2Object: mocks.upload,
  deleteR2Objects: mocks.remove,
}));

const endpoint = "https://www.stylekit.top/api/profile/avatar";
const oldUrl = "https://cdn.example/avatars/user-1/avatar.png?v=1";
const previousUrl = "https://cdn.example/avatars/user-1/avatar-15a3c578-2f2e-4bc9-91e5-22feb1ed9968.webp";
const newUrl = "https://cdn.example/avatars/user-1/avatar-d564b7ba-4951-4831-baaa-ae909a491822.webp";

function profile(avatarUrl: string) {
  const user = { id: "user-1", user_metadata: { avatar_url: avatarUrl } };
  mocks.getUser.mockResolvedValue({ data: { user }, error: null });
}

async function upload(file?: File) {
  const form = new FormData();
  const jpeg = await sharp({ create: { width: 432, height: 864, channels: 3, background: "red" } })
    .jpeg().toBuffer();
  form.set("file", file ?? new File([new Uint8Array(jpeg)], "avatar.jpg", { type: "image/jpeg" }));
  return POST(new Request(endpoint, { method: "POST", body: form }));
}

function cleanup(previousAvatarUrl = previousUrl, savedAvatarUrl = newUrl) {
  return DELETE(new Request(endpoint + "?stale=1", {
    method: "DELETE", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ previousAvatarUrl, savedAvatarUrl }),
  }));
}

beforeEach(() => {
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
  mocks.config.mockReturnValue({ publicBaseUrl: "https://cdn.example" });
  mocks.upload.mockImplementation(async ({ key }) => "https://cdn.example/" + key);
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

  it("writes a unique object key in the user's namespace for every compressed upload", async () => {
    const first = await (await upload()).json();
    const second = await (await upload()).json();
    expect(first.avatarUrl).toMatch(/^https:\/\/cdn\.example\/avatars\/user-1\/avatar-[0-9a-f-]{36}\.webp$/);
    expect(first.avatarUrl).not.toBe(second.avatarUrl);
    const stored = mocks.upload.mock.calls[0][0];
    expect(stored).toMatchObject({ contentType: "image/webp", onlyIfAbsent: true });
    expect(stored.body.length).toBeLessThanOrEqual(100_000);
    expect(await sharp(stored.body).metadata()).toMatchObject({ format: "webp", width: 128, height: 256 });
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("does not fall back to writing Supabase when R2 is unavailable", async () => {
    mocks.config.mockReturnValue(null);
    expect((await upload()).status).toBe(503);
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("rejects invalid files, malformed multipart and a large streamed body without writes", async () => {
    expect((await upload(new File(["invalid"], "avatar.png", { type: "image/png" }))).status).toBe(415);
    expect((await POST(new Request(endpoint, { method: "POST", body: "non-form" }))).status).toBe(400);
    const huge = new File([new Uint8Array(6 * 1024 * 1024)], "avatar.jpg", { type: "image/jpeg" });
    expect((await upload(huge)).status).toBe(413);
    expect(mocks.upload).not.toHaveBeenCalled();
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("keeps the previous upload for historical submissions after a confirmed replacement", async () => {
    profile(newUrl);
    const response = await cleanup();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ avatarUrl: newUrl });
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("does not remove a replacement if cleanup for an earlier removal arrives late", async () => {
    profile(newUrl);
    expect(await (await cleanup(previousUrl, "")).json()).toEqual({ avatarUrl: newUrl });
    expect(await (await cleanup(newUrl, newUrl)).json()).toEqual({ avatarUrl: newUrl });
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it.each([
    oldUrl,
    previousUrl.replace("user-1", "user-2"),
    previousUrl.replace("cdn.example", "other.example/storage/v1/object/public"),
    previousUrl.replace("avatar-", "preview/avatar-"),
    "https://cdn.example/%zz",
  ])(
    "preserves migrated and untrusted objects %s", async (avatarUrl) => {
      profile(newUrl);
      expect(await (await cleanup(avatarUrl)).json()).toEqual({ avatarUrl: newUrl });
      expect(mocks.remove).not.toHaveBeenCalled();
    },
  );

  it("allows repeat requests from old clients without any storage access", async () => {
    profile("");
    mocks.config.mockReturnValue(null);
    for (const url of [endpoint, endpoint + "?stale=1", endpoint + "?stale=1"]) {
      const response = await DELETE(new Request(url, { method: "DELETE" }));
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ avatarUrl: "" });
    }
    expect(mocks.config).not.toHaveBeenCalled();
    expect(mocks.upload).not.toHaveBeenCalled();
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("requires a signed-in user even for a legacy cleanup request", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null });
    expect((await cleanup()).status).toBe(401);
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("rejects cross-origin deletion before reading the profile", async () => {
    const request = new Request(endpoint, { method: "DELETE", headers: { origin: "https://other.example" } });
    expect((await DELETE(request)).status).toBe(403);
    expect(mocks.getUser).not.toHaveBeenCalled();
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("refuses an avatar write after the active account has changed", async () => {
    const response = await POST(new Request(endpoint, {
      method: "POST",
      headers: { "x-stylekit-expected-user": "another-account" },
    }));
    expect(response.status).toBe(401);
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("distinguishes avatar removal from a missing profile lookup for old comments", async () => {
    const row = { user_id: "user-1", avatar_url: oldUrl };
    const removed = buildIdentityFromAuthData("user-1", { avatar_url: "" }, {});
    expect(toCommentOutput(row, removed).avatar_url).toBeNull();
    expect(toCommentOutput(row, null).avatar_url).toBe(oldUrl);
    profile("");
    expect((await cleanup(previousUrl, "")).status).toBe(200);
    expect(mocks.remove).not.toHaveBeenCalled();
  });
});
