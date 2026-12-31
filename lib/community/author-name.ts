import { UUID_RE } from "./db-compat";

export function communityDisplayName(metadata: Record<string, unknown>): string | null {
  for (const value of [metadata.display_name, metadata.user_name, metadata.full_name, metadata.name]) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

export function defaultAuthorName(userId: string | null): string {
  return userId && UUID_RE.test(userId) ? `User ${userId.slice(0, 8)}` : "User";
}
