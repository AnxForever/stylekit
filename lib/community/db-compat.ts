export const LEGACY_USER_SESSION_PREFIX = "user:";
export const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface DbErrorLike {
  code?: string | null;
  message?: string | null;
  details?: string | null;
}

export function readDbErrorMessage(
  error: DbErrorLike | null | undefined,
): string {
  return `${error?.message ?? ""} ${error?.details ?? ""}`.toLowerCase();
}

export function readErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  if (error && typeof error === "object") {
    if ("message" in error && typeof error.message === "string") {
      return error.message;
    }
  }
  if (typeof error === "string") {
    return error;
  }
  return "Unknown error";
}

export function buildLegacyUserSessionId(userId: string): string {
  return `${LEGACY_USER_SESSION_PREFIX}${userId}`;
}

export function isMissingColumnError(
  error: DbErrorLike | null | undefined,
  column: string,
): boolean {
  const code = error?.code ?? null;
  if (code !== "42703" && code !== "PGRST204") {
    return false;
  }
  return readDbErrorMessage(error).includes(column.toLowerCase());
}

export function isMissingUserIdColumnError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const code = "code" in error && typeof error.code === "string" ? error.code : null;
  if (code !== "42703" && code !== "PGRST204") {
    return false;
  }

  return readErrorMessage(error).toLowerCase().includes("user_id");
}

export function shouldTryLegacyIdentity(
  error: DbErrorLike | null | undefined,
  requiredColumns: string[],
): boolean {
  if (!error) return false;

  const hasNoStructuredDetails = !error.code && !error.message && !error.details;
  if (hasNoStructuredDetails) {
    return true;
  }

  return requiredColumns.some((column) => isMissingColumnError(error, column));
}
