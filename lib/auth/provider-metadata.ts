import { isManagedAvatarUrl } from "@/lib/storage/media-url";

/** Refresh provider fields without replacing a StyleKit upload or an explicit removal. */
export function mergeProviderMetadata(
  existing: unknown,
  provider: Record<string, unknown>,
): Record<string, unknown> {
  if (!existing || typeof existing !== "object" || Array.isArray(existing)) {
    return { ...provider };
  }

  const saved = existing as Record<string, unknown>;
  const avatar = saved.avatar_url;
  const merged = { ...saved, ...provider };
  if (typeof avatar === "string" && (avatar === "" || isManagedAvatarUrl(avatar))) {
    merged.avatar_url = avatar;
  }
  return merged;
}
