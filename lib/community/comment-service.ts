import type { SupabaseClient, User } from "@supabase/supabase-js";
import { getAdminUserIds } from "@/lib/auth/admin-policy";
import { loadUserTitleRuleMap } from "@/lib/auth/user-title-policy";
import { defaultAuthorName } from "./author-name";
import {
  buildIdentityFromAuthData,
  isTableRow,
  loadAuthorIdentities,
  lookupSeqIdMap,
  resolveRowUserId,
  toCommentOutput,
  type CommentOutput,
} from "./comment-records";
import { attachReplyContexts, isReplySchemaMissing, readCommentRows } from "./comment-threads";
import {
  buildLegacyUserSessionId,
  isMissingColumnError,
  shouldTryLegacyIdentity,
  UUID_RE,
  type DbErrorLike,
} from "./db-compat";
import { getPublicDiscussionStyle } from "./public-style";

type StyleFailure = "style-not-found" | "style-unavailable";
type DatabaseFailure = { ok: false; reason: "database"; error: DbErrorLike };

type PublishResult =
  | { ok: true; comment: CommentOutput }
  | DatabaseFailure
  | {
      ok: false;
      reason:
        | StyleFailure
        | "daily-limit"
        | "parent-unavailable"
        | "parent-not-found"
        | "parent-deleted"
        | "replies-unsupported"
        | "reply-write-failed";
    };

type ListResult =
  | { ok: true; comments: CommentOutput[]; total: number; repliesEnabled: boolean }
  | DatabaseFailure
  | { ok: false; reason: "reply-context-unavailable" };

const LEGACY_AUTHOR_COLUMNS = ["user_id", "avatar_url"];
const AUTHOR_TITLE_FIELDS =
  "user_id, custom_title, title_color, is_owner, title_enabled, updated_at, updated_by";

async function readSequenceIds(db: SupabaseClient, userIds: string[]) {
  const { data, error } = await db.from("user_seq_ids").select("user_id, seq_id").in("user_id", userIds);
  return { data: Array.isArray(data) ? data : null, error };
}

function readCommentTitleRules(db: SupabaseClient, userIds: string[]) {
  return loadUserTitleRuleMap(userIds.filter((userId) => UUID_RE.test(userId)), async (ids) => {
    const readTitles = (fields: string) => db.from("user_titles").select(fields).in("user_id", ids);
    const withIcon = await readTitles(`${AUTHOR_TITLE_FIELDS}, title_icon_path`);
    const { data, error } = isMissingColumnError(withIcon.error, "title_icon_path")
      ? await readTitles(AUTHOR_TITLE_FIELDS)
      : withIcon;
    return { data: Array.isArray(data) ? data : null, error };
  });
}

export async function getCommentStyleFailure(slug: string): Promise<StyleFailure | null> {
  try {
    return await getPublicDiscussionStyle(slug) ? null : "style-not-found";
  } catch {
    return "style-unavailable";
  }
}

export async function publishComment(
  db: SupabaseClient,
  { slug, actor, content, replyToId, ipAddress }: {
    slug: string;
    actor: Pick<User, "id" | "user_metadata" | "app_metadata">;
    content: string;
    replyToId?: string;
    ipAddress: string | null;
  }
): Promise<PublishResult> {
  const adminUserIds = new Set(getAdminUserIds());
  let identity = buildIdentityFromAuthData(actor.id, actor.user_metadata, actor.app_metadata);
  if (UUID_RE.test(actor.id)) {
    const seqIds = await lookupSeqIdMap([actor.id], (ids) => readSequenceIds(db, ids));
    const seqId = seqIds?.get(actor.id);
    if (seqId != null) identity = { ...identity, seqId };
  }
  const titleRuleMap = await readCommentTitleRules(db, [actor.id]);

  const legacySessionId = buildLegacyUserSessionId(actor.id);
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const countComments = () => db.from("style_comments")
    .select("*", { count: "exact", head: true }).eq("style_slug", slug);
  const modernCount = await countComments().eq("user_id", actor.id).gte("created_at", oneDayAgo);
  const retryLegacyCount = shouldTryLegacyIdentity(modernCount.error, ["user_id"]);
  const dailyCount = retryLegacyCount
    ? await countComments().in("session_id", [legacySessionId, actor.id]).gte("created_at", oneDayAgo)
    : modernCount;
  if (dailyCount.error) return { ok: false, reason: "database", error: dailyCount.error };
  if ((dailyCount.count ?? 0) >= 5) return { ok: false, reason: "daily-limit" };

  const styleFailure = await getCommentStyleFailure(slug);
  if (styleFailure) return { ok: false, reason: styleFailure };

  if (replyToId) {
    const parent = await db.from("style_comments").select("id")
      .eq("style_slug", slug).eq("id", replyToId).maybeSingle();
    if (parent.error) return { ok: false, reason: "parent-unavailable" };
    if (!parent.data) return { ok: false, reason: "parent-not-found" };
  }

  const comment = {
    style_slug: slug,
    content,
    // Profile names can be 60 characters. The stored comment snapshot is
    // limited to 50 code points by migration 002.
    author_name: Array.from(identity.displayName ?? defaultAuthorName(actor.id)).slice(0, 50).join(""),
    ip_address: ipAddress,
  };
  const authorFields = "id, content, author_name, avatar_url, user_id, session_id, created_at";
  const modernInsert = await db.from("style_comments").insert({
    ...comment,
    ...(replyToId ? { reply_to_id: replyToId } : {}),
    session_id: null,
    user_id: actor.id,
    avatar_url: identity.avatarUrl || null,
  }).select(replyToId ? `${authorFields}, reply_to_id, is_reply` : authorFields).single();

  let row: unknown = modernInsert.data;
  if (modernInsert.error) {
    if (replyToId) {
      if (isReplySchemaMissing(modernInsert.error)) return { ok: false, reason: "replies-unsupported" };
      if (modernInsert.error.code === "23503") return { ok: false, reason: "parent-deleted" };
      return { ok: false, reason: "reply-write-failed" };
    }
    if (!retryLegacyCount && !shouldTryLegacyIdentity(modernInsert.error, LEGACY_AUTHOR_COLUMNS)) {
      return { ok: false, reason: "database", error: modernInsert.error };
    }
    const legacyInsert = await db.from("style_comments").insert({
      ...comment,
      session_id: legacySessionId,
    }).select("id, content, author_name, session_id, created_at").single();
    if (legacyInsert.error) return { ok: false, reason: "database", error: legacyInsert.error };
    row = legacyInsert.data;
  }

  return {
    ok: true,
    comment: toCommentOutput(row, identity, actor.id, { adminUserIds, titleRuleMap }),
  };
}

export async function listComments(
  db: SupabaseClient,
  slug: string,
  options: { limit: number; offset: number; commentId?: string }
): Promise<ListResult> {
  const adminUserIds = new Set(getAdminUserIds());
  const authAdmin = db.auth?.admin;
  const getUserById = authAdmin && typeof authAdmin.getUserById === "function"
    ? (userId: string) => authAdmin.getUserById(userId)
    : undefined;
  const modern = await readCommentRows(db, slug, options);
  const legacy = shouldTryLegacyIdentity(modern.error, LEGACY_AUTHOR_COLUMNS);
  const result = legacy ? await readCommentRows(db, slug, { ...options, legacy }) : modern;
  if (result.error) return { ok: false, reason: "database", error: result.error };

  const rows = (Array.isArray(result.data) ? result.data : [])
    .map((row) => isTableRow(row) ? row : {});
  const userIds = [...new Set(rows.map(resolveRowUserId).filter((id): id is string => Boolean(id)))];
  const [identityMap, titleRuleMap] = await Promise.all([
    loadAuthorIdentities(userIds, getUserById, (ids) => readSequenceIds(db, ids)),
    readCommentTitleRules(db, userIds),
  ]);
  const comments = rows.map((row) => {
    const userId = resolveRowUserId(row);
    const identity = userId ? identityMap.get(userId) ?? null : null;
    return toCommentOutput(row, identity, userId, { adminUserIds, titleRuleMap });
  });

  try {
    return {
      ok: true,
      comments: legacy ? comments : await attachReplyContexts(db, slug, comments),
      total: result.count ?? 0,
      repliesEnabled: !legacy && result.repliesEnabled,
    };
  } catch {
    return { ok: false, reason: "reply-context-unavailable" };
  }
}
