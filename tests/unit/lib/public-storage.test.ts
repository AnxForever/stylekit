import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  isR2StorageConfigured: vi.fn(),
  getR2Config: vi.fn(),
  getR2ObjectKey: vi.fn((bucket: string, key: string) => `${bucket}/${key}`),
  getR2PublicUrl: vi.fn((key: string) => `https://assets.example.com/${key}`),
  putR2Object: vi.fn(),
  deleteR2Objects: vi.fn(),
  listR2ObjectKeys: vi.fn(),
  getSupabaseAdmin: vi.fn(),
}));

vi.mock("@/lib/storage/r2", () => mocks);
vi.mock("@/lib/supabase/server", () => ({ getSupabaseAdmin: mocks.getSupabaseAdmin }));

import {
  deletePublicObjectByUrl,
  deletePublicObjectPrefix,
  extractPublicObjectKey,
  uploadPublicObject,
} from "@/lib/storage/public-storage";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.isR2StorageConfigured.mockReturnValue(false);
  mocks.getR2Config.mockReturnValue(null);
  mocks.putR2Object.mockResolvedValue("https://assets.example.com/avatars/user/avatar.png");
  mocks.deleteR2Objects.mockResolvedValue(undefined);
  mocks.listR2ObjectKeys.mockResolvedValue([]);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

function configureSupabase() {
  const upload = vi.fn().mockResolvedValue({ error: null });
  const remove = vi.fn().mockResolvedValue({ error: null });
  const list = vi.fn().mockResolvedValue({ data: [], error: null });
  const getPublicUrl = vi.fn().mockReturnValue({
    data: { publicUrl: "https://project.supabase.co/storage/v1/object/public/avatars/user/avatar.png" },
  });
  mocks.getSupabaseAdmin.mockReturnValue({
    storage: { from: vi.fn().mockReturnValue({ upload, remove, list, getPublicUrl }) },
  });
  return { upload, remove, list, getPublicUrl };
}

describe("public storage adapter", () => {
  it("keeps Supabase Storage as the fallback when R2 is not configured", async () => {
    const { upload, getPublicUrl } = configureSupabase();

    const url = await uploadPublicObject({
      bucket: "avatars",
      key: "user/avatar.png",
      body: new Blob(["png"], { type: "image/png" }),
      contentType: "image/png",
      cacheControl: "31536000",
      upsert: true,
    });

    expect(url).toContain("/storage/v1/object/public/avatars/user/avatar.png");
    expect(upload).toHaveBeenCalledWith(
      "user/avatar.png",
      expect.any(Blob),
      expect.objectContaining({ contentType: "image/png", upsert: true })
    );
    expect(getPublicUrl).toHaveBeenCalledWith("user/avatar.png");
  });

  it("uploads to R2 with a bucket-prefixed key when configured", async () => {
    mocks.isR2StorageConfigured.mockReturnValue(true);

    const url = await uploadPublicObject({
      bucket: "avatars",
      key: "user/avatar.png",
      body: new Blob(["png"], { type: "image/png" }),
      contentType: "image/png",
      cacheControl: "31536000",
      upsert: true,
    });

    expect(url).toBe("https://assets.example.com/avatars/user/avatar.png");
    expect(mocks.putR2Object).toHaveBeenCalledWith({
      key: "avatars/user/avatar.png",
      body: expect.any(Buffer),
      contentType: "image/png",
      cacheControl: "31536000",
      onlyIfAbsent: false,
    });
    expect(mocks.getSupabaseAdmin).not.toHaveBeenCalled();
  });

  it("deletes an R2 prefix through listing and batch deletion", async () => {
    mocks.isR2StorageConfigured.mockReturnValue(true);
    mocks.listR2ObjectKeys.mockResolvedValue(["avatars/user/avatar.png", "avatars/user/old.png"]);

    await deletePublicObjectPrefix("avatars", "user/");

    expect(mocks.listR2ObjectKeys).toHaveBeenCalledWith("avatars/user/");
    expect(mocks.deleteR2Objects).toHaveBeenCalledWith([
      "avatars/user/avatar.png",
      "avatars/user/old.png",
    ]);
  });

  it("extracts both legacy Supabase and R2 object keys", () => {
    mocks.getR2Config.mockReturnValue({ publicBaseUrl: "https://assets.example.com" });

    expect(extractPublicObjectKey(
      "support-acknowledgments",
      "https://project.supabase.co/storage/v1/object/public/support-acknowledgments/acknowledgments/receipt.png?v=1"
    )).toBe("acknowledgments/receipt.png");
    expect(extractPublicObjectKey(
      "support-acknowledgments",
      "https://assets.example.com/support-acknowledgments/acknowledgments/receipt.png?v=1"
    )).toBe("acknowledgments/receipt.png");
    expect(extractPublicObjectKey(
      "support-acknowledgments",
      "https://assets.example.com/other/receipt.png"
    )).toBeNull();
  });

  it("deletes legacy Supabase objects from Supabase even when R2 is configured", async () => {
    mocks.isR2StorageConfigured.mockReturnValue(true);
    mocks.getR2Config.mockReturnValue({ publicBaseUrl: "https://assets.example.com" });
    const { remove } = configureSupabase();

    await expect(deletePublicObjectByUrl(
      "support-acknowledgments",
      "https://project.supabase.co/storage/v1/object/public/support-acknowledgments/acknowledgments/receipt.png"
    )).resolves.toBe(true);
    expect(remove).toHaveBeenCalledWith(["acknowledgments/receipt.png"]);
    expect(mocks.deleteR2Objects).not.toHaveBeenCalled();
  });

  it("deletes by legacy or R2 URL", async () => {
    mocks.isR2StorageConfigured.mockReturnValue(true);
    mocks.getR2Config.mockReturnValue({ publicBaseUrl: "https://assets.example.com" });

    await expect(deletePublicObjectByUrl(
      "support-acknowledgments",
      "https://assets.example.com/support-acknowledgments/acknowledgments/receipt.png"
    )).resolves.toBe(true);
    expect(mocks.deleteR2Objects).toHaveBeenCalledWith([
      "support-acknowledgments/acknowledgments/receipt.png",
    ]);
  });
});
