import { describe, expect, it, vi } from "vitest";
import { findUserByEmail } from "../find-user-by-email";

describe("findUserByEmail", () => {
  it("stops at the last page when no address matches", async () => {
    const listUsers = vi.fn().mockResolvedValueOnce({
      data: { users: [{ id: "other", email: "other@example.com" }], nextPage: null },
      error: null,
    });
    await expect(findUserByEmail({ listUsers }, "a@example.com")).resolves.toBeNull();
    expect(listUsers).toHaveBeenCalledTimes(1);
  });

  it("handles missing pagination headers on a full page and propagates a later error", async () => {
    const failure = new Error("directory unavailable");
    const listUsers = vi.fn()
      .mockResolvedValueOnce({
        data: { users: Array.from({ length: 1000 }, (_, i) => ({ id: String(i) })) },
        error: null,
      })
      .mockResolvedValueOnce({ data: { users: [] }, error: failure });
    await expect(findUserByEmail({ listUsers }, "a@example.com")).rejects.toBe(failure);
    expect(listUsers).toHaveBeenCalledTimes(2);
  });

  it("stops at a full final page when the server reports the total", async () => {
    const listUsers = vi.fn().mockResolvedValueOnce({
      data: { users: Array.from({ length: 1000 }, (_, i) => ({ id: String(i) })), total: 1000 },
      error: null,
    });
    await expect(findUserByEmail({ listUsers }, "a@example.com")).resolves.toBeNull();
    expect(listUsers).toHaveBeenCalledTimes(1);
  });

  it("stops on an empty page even when the pagination links are stale", async () => {
    const listUsers = vi.fn().mockResolvedValueOnce({
      data: { users: [], nextPage: 2, total: 1 },
      error: null,
    });
    await expect(findUserByEmail({ listUsers }, "a@example.com")).resolves.toBeNull();
    expect(listUsers).toHaveBeenCalledTimes(1);
  });

  it("stops when the directory keeps returning the same page", async () => {
    const page = { data: { users: [{ id: "other" }], nextPage: 2 }, error: null };
    const listUsers = vi.fn().mockResolvedValueOnce(page).mockResolvedValueOnce(page);
    await expect(findUserByEmail({ listUsers }, "a@example.com")).resolves.toBeNull();
    expect(listUsers).toHaveBeenCalledTimes(2);
  });
});
