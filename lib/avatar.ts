import { migratedAvatarSrc } from "@/lib/storage/media-url";

const EXACT_ALLOWED_AVATAR_HOSTS = new Set([
  "avatars.githubusercontent.com",
  "gravatar.com",
  "www.gravatar.com",
  "secure.gravatar.com",
  "cdn.ldstatic.com",
  "linux.do",
  "connect.linux.do",
]);

const ALLOWED_AVATAR_HOST_SUFFIXES = [".linux.do", ".gravatar.com"];
const PROXIED_AVATAR_HOSTS = new Set([
  "avatars.githubusercontent.com",
  "gravatar.com",
  "www.gravatar.com",
  "secure.gravatar.com",
  "cdn.ldstatic.com",
]);
const PROXIED_AVATAR_HOST_SUFFIXES = [".gravatar.com"];

export function isAllowedAvatarHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  return (
    EXACT_ALLOWED_AVATAR_HOSTS.has(normalized) ||
    ALLOWED_AVATAR_HOST_SUFFIXES.some((suffix) => normalized.endsWith(suffix))
  );
}

export function shouldProxyAvatarHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  return (
    PROXIED_AVATAR_HOSTS.has(normalized) ||
    PROXIED_AVATAR_HOST_SUFFIXES.some((suffix) => normalized.endsWith(suffix))
  );
}

/** For public responses only. Profile, comment and submission writes keep the source URL. */
export function getPublicAvatarUrl(value: unknown): string | null {
  const url = typeof value === "string" ? value.trim() : "";
  return url ? migratedAvatarSrc(url) : null;
}

export function getAvatarImageSrc(value: string | null | undefined): string | null {
  const trimmed = getPublicAvatarUrl(value);
  if (!trimmed) {
    return null;
  }

  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" || !shouldProxyAvatarHostname(parsed.hostname)) {
      return trimmed;
    }

    return `/api/avatar?url=${encodeURIComponent(parsed.toString())}`;
  } catch {
    return trimmed;
  }
}
