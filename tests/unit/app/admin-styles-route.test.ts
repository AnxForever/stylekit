import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/admin/styles/route";
import { getSupabaseAdmin } from "@/lib/supabase/server";

vi.mock("@/lib/auth/admin-api", () => ({
  checkAdminApiAccess: async () => ({ allowed: true }),
}));
vi.mock("@/lib/supabase/server", () => ({ getSupabaseAdmin: vi.fn() }));
vi.mock("@/lib/styles/meta", () => ({
  stylesMeta: [{ slug: "editorial", nameEn: "Editorial" }],
}));

describe("GET /api/admin/styles", () => {
  it("counts canonical favorites using the public catalog's pagination", async () => {
    const range = vi.fn()
      .mockResolvedValueOnce({ data: [{ style_slug: "editorial" }], count: 2, error: null })
      .mockResolvedValueOnce({ data: [{ style_slug: "editorial" }], count: null, error: null });
    const from = vi.fn((table: string) => ({
      select: () => {
        if (table === "user_favorites") return { order: () => ({ range }) };
        const limit = async () => ({ data: [] });
        return { limit, eq: () => ({ limit }) };
      },
    }));
    vi.mocked(getSupabaseAdmin).mockReturnValue({ from });

    const response = await GET(new Request("https://stylekit.top/api/admin/styles"));
    const body = await response.json();
    expect(body.styles[0].stats.totalFavorites).toBe(2);
    expect(from).not.toHaveBeenCalledWith("style_favorites");
    expect(range).toHaveBeenNthCalledWith(1, 0, 999);
    expect(range).toHaveBeenNthCalledWith(2, 1, 1000);
  });
});
