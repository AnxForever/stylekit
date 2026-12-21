import type { SupabaseClient } from "@supabase/supabase-js";
import { mergeKitCollections } from "./merge";
import { isKitId, normalizeKits, resolveActiveKitId } from "./storage";
import type { KitCollection } from "./types";

const KIT_TABLE = "user_kits";
const MAX_SAVE_ATTEMPTS = 3;

export function isKitStorageUnavailable(error: { code?: string; message?: string }): boolean {
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  return (error.code === "42703" || error.code === "PGRST204")
    && `${error.message ?? ""} ${"details" in error && typeof error.details === "string" ? error.details : ""}`
      .includes("deleted_kit_ids");
}

export function readStoredKits(db: SupabaseClient, userId: string) {
  return db.from(KIT_TABLE).select("kits, active_kit_id").eq("user_id", userId).maybeSingle();
}

export async function saveStoredKits(
  db: SupabaseClient,
  userId: string,
  incoming: Omit<KitCollection, "activeKitId"> & { activeKitId?: string }
): Promise<
  | { kind: "saved"; collection: KitCollection }
  | { kind: "unavailable" | "load-failed" | "save-failed" | "conflict" }
> {
  for (let attempt = 0; attempt < MAX_SAVE_ATTEMPTS; attempt += 1) {
    const { data: existing, error } = await db.from(KIT_TABLE)
      .select("kits, active_kit_id, updated_at, deleted_kit_ids")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) {
      return { kind: isKitStorageUnavailable(error) ? "unavailable" : "load-failed" };
    }

    const deletedKitIds = [...new Set([
      ...(existing?.deleted_kit_ids ?? []).filter(isKitId),
      ...incoming.deletedKitIds,
    ])];
    const kits = mergeKitCollections(incoming.kits, normalizeKits(existing?.kits), deletedKitIds);
    const activeKitId = resolveActiveKitId(kits, incoming.activeKitId || existing?.active_kit_id);
    const revision = existing ? Date.parse(existing.updated_at) : 0;
    const row = {
      kits,
      active_kit_id: activeKitId,
      deleted_kit_ids: deletedKitIds,
      updated_at: new Date(Math.max(Date.now(), revision + 1)).toISOString(),
    };
    const write = existing
      ? await db.from(KIT_TABLE).update(row)
        .eq("user_id", userId).eq("updated_at", existing.updated_at)
        .select("user_id").maybeSingle()
      : await db.from(KIT_TABLE).insert({ user_id: userId, ...row })
        .select("user_id").single();

    if (write.data) {
      return { kind: "saved", collection: { kits, activeKitId, deletedKitIds } };
    }
    if (write.error && (existing || write.error.code !== "23505")) {
      return { kind: isKitStorageUnavailable(write.error) ? "unavailable" : "save-failed" };
    }
  }
  return { kind: "conflict" };
}
