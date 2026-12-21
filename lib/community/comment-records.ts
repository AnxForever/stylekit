import {
  resolveUserTitle,
  type UserTitleRule,
} from "@/lib/auth/user-title-policy";
import type { ReplyContext } from "@/lib/community/comment-threads";
import {
  LEGACY_USER_SESSION_PREFIX,
  UUID_RE,
  type DbErrorLike,
} from "@/lib/community/db-compat";

const DB_NOT_READY_CODES = new Set([
  "42P01",
  "42703",
  "42883",
  "PGRST204",
  "PGRST205",
]);

export type AuthorProvider =
  | "google"
  | "github"
  | "linuxdo"
  | "nodeloc"
  | "unknown";

export interface AuthorIdentity {
  userId: string;
  displayName: string | null;
  avatarUrl: string | null;
  provider: AuthorProvider;
  seqId: number | null;
  profileTitle: string | null;
}

export interface CommentOutput {
  reply_to_id: string | null;
  is_reply: boolean;
  reply_to?: ReplyContext | null;
  id: string;
  content: string;
  author_name: string;
  avatar_url: string | null;
  user_id: string | null;
  created_at: string;
  author_provider: AuthorProvider;
  author_seq_id: number | null;
  author_title: string | null;
  author_title_color: string | null;
  author_title_icon_path: string | null;
}

interface AuthLookupResult {
  data?: {
    user?: unknown;
  } | null;
  error?: DbErrorLike | null;
}

export type GetUserByIdFn = (userId: string) => Promise<AuthLookupResult>;

export type TableRow = Record<string, unknown>;

interface SeqLookupResult {
  data: unknown[] | null;
  error: DbErrorLike | null;
}

export type SeqLookupFn = (userIds: string[]) => Promise<SeqLookupResult>;

export function isTableRow(value: unknown): value is TableRow {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  return value as Record<string, unknown>;
}

export function asString(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asPositiveInt(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value > 0) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number.parseInt(value, 10);
    if (Number.isInteger(parsed) && parsed > 0) {
      return parsed;
    }
  }

  return null;
}

function normalizeProvider(value: unknown): AuthorProvider {
  if (
    value === "google" ||
    value === "github" ||
    value === "linuxdo" ||
    value === "nodeloc"
  ) {
    return value;
  }
  return "unknown";
}

export function classifyDbError(error: DbErrorLike | null | undefined): {
  status: number;
  code: string;
  message: string;
} {
  const dbCode = error?.code ?? null;
  const combinedMessage = `${error?.message ?? ""} ${error?.details ?? ""}`.toLowerCase();
  const hasSessionNullViolation =
    dbCode === "23502" && combinedMessage.includes("session_id");

  if (hasSessionNullViolation) {
    return {
      status: 503,
      code: "DB_SCHEMA_MISMATCH",
      message:
        "Comments schema is outdated. Apply Supabase migration 005 (session_id nullable).",
    };
  }

  if (dbCode && DB_NOT_READY_CODES.has(dbCode)) {
    return {
      status: 503,
      code: "DB_NOT_READY",
      message: "Comments database schema is not ready. Run Supabase migrations 002-005.",
    };
  }

  return {
    status: 500,
    code: "DB_WRITE_FAILED",
    message: "Failed to save comment.",
  };
}

function parseLegacySessionUserId(sessionId: string | null): string | null {
  if (!sessionId) {
    return null;
  }

  const trimmed = sessionId.trim();
  if (!trimmed) {
    return null;
  }

  const candidate = trimmed.startsWith(LEGACY_USER_SESSION_PREFIX)
    ? trimmed.slice(LEGACY_USER_SESSION_PREFIX.length)
    : trimmed;

  return UUID_RE.test(candidate) ? candidate : null;
}

export function resolveRowUserId(row: TableRow): string | null {
  const fromUserIdColumn = asString(row.user_id);
  if (fromUserIdColumn) {
    return fromUserIdColumn;
  }

  const fromSession = parseLegacySessionUserId(asString(row.session_id));
  if (fromSession) {
    return fromSession;
  }

  return null;
}

function defaultAuthorName(userId: string | null): string {
  if (userId && UUID_RE.test(userId)) {
    return `User ${userId.slice(0, 8)}`;
  }
  return "User";
}

export function buildIdentityFromAuthData(
  userId: string,
  userMetadataRaw: unknown,
  appMetadataRaw: unknown,
): AuthorIdentity {
  const userMetadata = asRecord(userMetadataRaw);
  const appMetadata = asRecord(appMetadataRaw);

  return {
    userId,
    displayName:
      asString(userMetadata.user_name) ??
      asString(userMetadata.full_name) ??
      asString(userMetadata.name),
    avatarUrl: asString(userMetadata.avatar_url),
    provider: normalizeProvider(userMetadata.provider ?? appMetadata.provider),
    seqId: asPositiveInt(userMetadata.seq_id),
    profileTitle: asString(userMetadata.user_title) ?? asString(userMetadata.title),
  };
}

function baseIdentity(userId: string): AuthorIdentity {
  return {
    userId,
    displayName: null,
    avatarUrl: null,
    provider: "unknown",
    seqId: null,
    profileTitle: null,
  };
}

export async function lookupSeqIdMap(
  userIds: string[],
  lookup: SeqLookupFn,
): Promise<Map<string, number> | null> {
  const result = new Map<string, number>();
  if (userIds.length === 0) {
    return result;
  }

  try {
    const { data, error } = await lookup(userIds);
    if (error || !Array.isArray(data)) {
      return null;
    }

    for (const row of data) {
      if (!isTableRow(row)) {
        continue;
      }
      const userId = asString(row.user_id);
      const seqId = asPositiveInt(row.seq_id);
      if (!userId || seqId == null) {
        continue;
      }
      result.set(userId, seqId);
    }
  } catch {
    return null;
  }

  return result;
}

export async function loadAuthorIdentities(
  userIds: string[],
  getUserById: GetUserByIdFn | undefined,
  lookupSeqIds: SeqLookupFn,
): Promise<Map<string, AuthorIdentity>> {
  const map = new Map<string, AuthorIdentity>();
  if (userIds.length === 0) {
    return map;
  }

  const seqLookupUserIds = Array.from(
    new Set(userIds.filter((userId) => UUID_RE.test(userId))),
  );
  const seqIdMapPromise =
    seqLookupUserIds.length > 0
      ? lookupSeqIdMap(seqLookupUserIds, lookupSeqIds)
      : Promise.resolve(new Map<string, number>());

  await Promise.all(
    userIds.map(async (userId) => {
      let identity = baseIdentity(userId);

      if (getUserById && UUID_RE.test(userId)) {
        try {
          const authResult = await getUserById(userId);
          const rawUser = authResult.data?.user;

          if (isTableRow(rawUser)) {
            identity = buildIdentityFromAuthData(
              userId,
              rawUser.user_metadata,
              rawUser.app_metadata,
            );
          }
        } catch {
          // Ignore auth lookup failures so comments can still load.
        }
      }

      map.set(userId, identity);
    }),
  );

  if (seqLookupUserIds.length > 0) {
    const seqIdMap = await seqIdMapPromise;
    if (!seqIdMap) {
      return map;
    }

    for (const userId of seqLookupUserIds) {
      const current = map.get(userId);
      if (!current) {
        continue;
      }

      const dbSeqId = seqIdMap.get(userId);
      // Always prefer DB value; if user has no row in user_seq_ids,
      // clear stale metadata seq_id that may hold pre-renumber values.
      map.set(userId, { ...current, seqId: dbSeqId ?? null });
    }
  }

  return map;
}

export function toCommentOutput(
  rawRow: unknown,
  identity: AuthorIdentity | null,
  fallbackUserId: string | null = null,
  options?: {
    adminUserIds: Set<string>;
    titleRuleMap: Map<string, UserTitleRule>;
  },
): CommentOutput {
  const row = isTableRow(rawRow) ? rawRow : {};
  const resolvedUserId = resolveRowUserId(row) ?? fallbackUserId;
  const resolvedRule =
    resolvedUserId && options
      ? options.titleRuleMap.get(resolvedUserId) ?? null
      : null;
  const resolvedTitle =
    resolvedUserId && options
      ? resolveUserTitle({
          userId: resolvedUserId,
          seqId: identity?.seqId ?? null,
          adminUserIds: options.adminUserIds,
          rule: resolvedRule,
          fallbackCustomTitle: identity?.profileTitle ?? null,
        })
      : null;
  const resolvedTitleColor =
    resolvedTitle && resolvedRule?.titleColor
      ? resolvedRule.titleColor
      : null;
  const resolvedTitleIconPath =
    resolvedTitle && resolvedRule?.titleIconPath
      ? resolvedRule.titleIconPath
      : null;

  return {
    reply_to_id: asString(row.reply_to_id),
    is_reply: row.is_reply === true,
    id: asString(row.id) ?? "",
    content: asString(row.content) ?? "",
    author_name:
      asString(row.author_name) ??
      identity?.displayName ??
      defaultAuthorName(resolvedUserId),
    avatar_url: asString(row.avatar_url) ?? identity?.avatarUrl ?? null,
    user_id: resolvedUserId,
    created_at: asString(row.created_at) ?? new Date(0).toISOString(),
    author_provider: identity?.provider ?? "unknown",
    author_seq_id: identity?.seqId ?? null,
    author_title: resolvedTitle,
    author_title_color: resolvedTitleColor,
    author_title_icon_path: resolvedTitleIconPath,
  };
}
