// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { KitProvider, useKit } from "@/lib/kit/context";
import { readAccountKitCollection, writeAccountKitCollection, writeKitCollection } from "@/lib/kit/storage";
import { KIT_SYNC_USER_HEADER, type Kit, type KitCollection } from "@/lib/kit/types";

const { auth } = vi.hoisted(() => ({
  auth: { user: null as { id: string } | null, loading: false },
}));
vi.mock("@/lib/auth/use-user", () => ({ useUser: () => auth }));
vi.mock("@/lib/auth/browser-client-loader", () => ({ loadAuthClient: async () => null }));

function kit(id: string): Kit {
  return { id, name: id, items: [], updatedAt: "2026-08-02T00:00:00.000Z" };
}

function collection(kits: Kit[]): KitCollection {
  return { kits, activeKitId: kits[0]?.id ?? "", deletedKitIds: [] };
}

function saved(kits: Kit[], deletedKitIds: string[] = []) {
  return Response.json({ success: true, persisted: true, ...collection(kits), deletedKitIds });
}

function deferredResponse() {
  let resolve!: (response: Response) => void;
  const promise = new Promise<Response>((complete) => { resolve = complete; });
  return { promise, resolve };
}

async function advance(ms: number) {
  await act(() => vi.advanceTimersByTimeAsync(ms));
}

function requestCollection(request: RequestInit): KitCollection {
  return JSON.parse(String(request.body)) as KitCollection;
}

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  auth.user = null;
  auth.loading = false;
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("kit account sync", () => {
  it("loads guest data separately and ignores the old account's response after a switch", async () => {
    const first = kit("firstaccount");
    const guest = kit("oldguest");
    writeKitCollection([guest], guest.id);
    writeAccountKitCollection("first", collection([first]));
    const pending = deferredResponse();
    const fetchKits = vi.fn<(_input: string, init: RequestInit) => Promise<Response>>()
      .mockReturnValueOnce(pending.promise)
      .mockResolvedValueOnce(saved([kit("secondaccount")]));
    vi.stubGlobal("fetch", fetchKits);

    auth.loading = true;
    const view = renderHook(() => useKit(), { wrapper: KitProvider });
    await advance(10);
    expect(view.result.current.kits).toEqual([]);

    auth.loading = false;
    auth.user = { id: "first" };
    view.rerender();
    await advance(10);
    const firstRequest = fetchKits.mock.calls[0][1];
    expect(requestCollection(firstRequest).kits).toEqual([first]);
    expect(new Headers(firstRequest.headers).get(KIT_SYNC_USER_HEADER)).toBe("first");

    auth.user = { id: "second" };
    view.rerender();
    expect(view.result.current.kits).toEqual([]);
    await advance(10);
    const secondRequest = fetchKits.mock.calls[1][1];
    expect(firstRequest.signal?.aborted).toBe(true);
    expect(requestCollection(secondRequest).kits).toEqual([]);
    expect(new Headers(secondRequest.headers).get(KIT_SYNC_USER_HEADER)).toBe("second");
    await act(async () => pending.resolve(saved([kit("latefirstaccount")])));
    expect(view.result.current.kits.map((entry) => entry.id)).toEqual(["secondaccount"]);
    expect(readAccountKitCollection("first").kits).toEqual([first]);

    auth.user = null;
    view.rerender();
    await advance(10);
    expect(view.result.current.kits).toEqual([guest]);
  });

  it("preserves edits and deletions made during the initial cloud request and sends them next", async () => {
    auth.user = { id: "first" };
    const first = kit("firstkit");
    const deleted = kit("deletedkit");
    writeAccountKitCollection("first", collection([first, deleted]));
    const pending = deferredResponse();
    const fetchKits = vi.fn<(_input: string, init: RequestInit) => Promise<Response>>()
      .mockReturnValueOnce(pending.promise)
      .mockImplementation(async (_input, request) => {
        const sent = requestCollection(request);
        return saved(sent.kits, sent.deletedKitIds);
      });
    vi.stubGlobal("fetch", fetchKits);

    const view = renderHook(() => useKit(), { wrapper: KitProvider });
    await advance(10);
    act(() => {
      view.result.current.addItem("style", "glassmorphism");
      view.result.current.renameKit(first.id, "Renamed");
      view.result.current.deleteKit(deleted.id);
    });
    await advance(1500);
    expect(fetchKits).toHaveBeenCalledOnce();
    await act(async () => pending.resolve(saved([first, deleted, kit("remotekit")])));
    expect(view.result.current.activeKitName).toBe("Renamed");
    expect(view.result.current.items.map((item) => item.slug)).toEqual(["glassmorphism"]);
    expect(view.result.current.kits.map((entry) => entry.id).sort()).toEqual([first.id, "remotekit"]);
    await advance(1500);
    expect(fetchKits).toHaveBeenCalledTimes(2);
    expect(requestCollection(fetchKits.mock.calls[1][1]).deletedKitIds).toEqual([deleted.id]);
    expect(readAccountKitCollection("first").deletedKitIds).toEqual([]);
  });

  it("retains a pending deletion until the cloud confirms a successful retry", async () => {
    auth.user = { id: "first" };
    const local = { ...collection([kit("firstkit")]), deletedKitIds: ["deletedkit"] };
    writeAccountKitCollection("first", local);
    const fetchKits = vi.fn<(_input: string, init: RequestInit) => Promise<Response>>()
      .mockRejectedValueOnce(new Error("Offline"))
      .mockResolvedValueOnce(saved(local.kits, local.deletedKitIds));
    vi.stubGlobal("fetch", fetchKits);

    renderHook(() => useKit(), { wrapper: KitProvider });
    await advance(10);
    expect(fetchKits).toHaveBeenCalledOnce();
    expect(readAccountKitCollection("first").deletedKitIds).toEqual(["deletedkit"]);
    await advance(1500);
    expect(fetchKits).toHaveBeenCalledTimes(2);
    expect(requestCollection(fetchKits.mock.calls[1][1]).deletedKitIds).toEqual(["deletedkit"]);
    expect(readAccountKitCollection("first").deletedKitIds).toEqual([]);
  });
});
