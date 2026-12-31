import { afterEach, expect, it, vi } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { createSubmissionSupabase } from "@/lib/submit/reviewer-supabase";

vi.mock("@supabase/supabase-js", () => ({ createClient: vi.fn() }));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

it("keeps the authenticated owner separate from the public display name on legacy inserts", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.test");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test");
  const single = vi.fn()
    .mockResolvedValueOnce({ error: { code: "42703", message: "Missing column user_id" } })
    .mockResolvedValueOnce({ data: { id: "record", slug: "style" } });
  const insert = vi.fn(() => ({ select: () => ({ single }) }));
  vi.mocked(createClient).mockReturnValue({ from: () => ({ insert }) } as never);

  await createSubmissionSupabase("style", {}, {}, {}, null, "account", "My display name");
  expect(insert).toHaveBeenNthCalledWith(2, expect.objectContaining({
    form_data: expect.objectContaining({
      __author: expect.objectContaining({ handle: "My display name", userId: "account" }),
    }),
  }));
});
