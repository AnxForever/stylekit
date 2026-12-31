import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerUser } from "@/lib/auth/supabase-server";
import { classifyDbError } from "@/lib/community/comment-records";
import { getCommentStyleFailure, listComments, publishComment } from "@/lib/community/comment-service";
import { COMMENT_MAX_LENGTH } from "@/lib/community/comments";
import { UUID_RE } from "@/lib/community/db-compat";
import { parseJsonBodyWithLimit } from "@/lib/security/json-body";
import {
  checkRateLimit,
  createRateLimitHeaders,
  getRequestClientKey,
} from "@/lib/security/rate-limit";
import { verifyTrustedOrigin } from "@/lib/security/request-origin";
import { isSupabaseConfigured } from "@/lib/submit/reviewer-supabase";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COMMENTS_RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const COMMENTS_RATE_LIMIT_MAX_REQUESTS = 40;
const MAX_BODY_BYTES = 8 * 1024;

const commentSchema = z.object({
  content: z.string().trim().min(1).max(COMMENT_MAX_LENGTH),
  replyToId: z.string().uuid().optional(),
});

const slugSchema = z.string().regex(SLUG_RE);
const styleErrors = {
  "style-not-found": { status: 404, error: "Style not found" },
  "style-unavailable": { status: 503, error: "Style availability could not be verified." },
};
const publishErrors = {
  ...styleErrors,
  "daily-limit": { status: 429, code: "COMMENT_DAILY_LIMIT", error: "Comment limit reached. Try again later." },
  "parent-unavailable": { status: 503, error: "Reply target could not be verified." },
  "parent-not-found": { status: 404, code: "PARENT_UNAVAILABLE", error: "The original comment is no longer available." },
  "parent-deleted": { status: 409, code: "PARENT_UNAVAILABLE", error: "The original comment is no longer available." },
  "replies-unsupported": {
    status: 503,
    code: "COMMUNITY_UPGRADE_REQUIRED",
    error: "Replies are temporarily unavailable while the community is upgraded.",
  },
  "reply-write-failed": { status: 503, error: "Could not publish the reply. Please try again." },
};

async function createCommentsClient() {
  const { createClient } = await import("@supabase/supabase-js");
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const slugParsed = slugSchema.safeParse(slug);
    if (!slugParsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid style slug" },
        { status: 400 }
      );
    }

    const originCheck = verifyTrustedOrigin(request);
    if (!originCheck.ok) {
      return NextResponse.json(
        { success: false, error: originCheck.error },
        { status: originCheck.status ?? 403 }
      );
    }

    const rateLimit = checkRateLimit({
      namespace: "api:style-comments",
      key: getRequestClientKey(request),
      limit: COMMENTS_RATE_LIMIT_MAX_REQUESTS,
      windowMs: COMMENTS_RATE_LIMIT_WINDOW_MS,
    });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, code: "RATE_LIMITED", error: "Too many comment requests. Please try again later." },
        { status: 429, headers: createRateLimitHeaders(rateLimit) }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: "Comments require database configuration" },
        { status: 503 }
      );
    }

    const user = await getServerUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Sign in to comment" },
        { status: 401 }
      );
    }

    const bodyResult = await parseJsonBodyWithLimit(request, {
      maxBytes: MAX_BODY_BYTES,
      tooLargeMessage: "Comment payload is too large.",
      invalidJsonMessage: "Invalid request",
    });
    if (!bodyResult.ok) {
      return NextResponse.json(
        { success: false, error: bodyResult.error },
        { status: bodyResult.status }
      );
    }

    const body = bodyResult.data;
    const parsed = commentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid comment. Max 280 characters." },
        { status: 400 }
      );
    }

    const result = await publishComment(await createCommentsClient(), {
      slug: slugParsed.data,
      actor: user,
      ...parsed.data,
      ipAddress: request.headers.get("x-forwarded-for")?.split(",")[0] ?? null,
    });
    if (result.ok) {
      return NextResponse.json({ success: true, comment: result.comment });
    }

    if (result.reason === "database") {
      const { status, code, message } = classifyDbError(result.error);
      return NextResponse.json({ success: false, code, error: message }, { status });
    }

    const { status, ...failure } = publishErrors[result.reason];
    return NextResponse.json({ success: false, ...failure }, { status });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const slugParsed = slugSchema.safeParse(slug);
  if (!slugParsed.success) {
    return NextResponse.json(
      { comments: [], total: 0, error: "Invalid style slug" },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ comments: [], total: 0, repliesEnabled: false });
  }

  const styleFailure = await getCommentStyleFailure(slugParsed.data);
  if (styleFailure) {
    const { status, error } = styleErrors[styleFailure];
    return NextResponse.json({ error }, { status });
  }

  const { searchParams } = new URL(request.url);
  const requestedComment = searchParams.get("comment");
  if (requestedComment !== null && !UUID_RE.test(requestedComment)) {
    return NextResponse.json({ error: "Invalid comment reference" }, { status: 400 });
  }
  const commentId = requestedComment ?? undefined;
  const limitParam = Number.parseInt(searchParams.get("limit") ?? "20", 10);
  const offsetParam = Number.parseInt(searchParams.get("offset") ?? "0", 10);
  const limit = Number.isFinite(limitParam)
    ? Math.min(Math.max(limitParam, 1), 50)
    : 20;
  const offset = Number.isFinite(offsetParam) ? Math.max(offsetParam, 0) : 0;

  const result = await listComments(await createCommentsClient(), slugParsed.data, {
    limit: commentId ? 1 : limit,
    offset: commentId ? 0 : offset,
    commentId,
  });
  if (result.ok) {
    const { comments, total, repliesEnabled } = result;
    return NextResponse.json({ comments, total, repliesEnabled });
  }

  if (result.reason === "database") {
    const { status, code, message } = classifyDbError(result.error);
    return NextResponse.json({ comments: [], total: 0, code, error: message }, { status });
  }
  return NextResponse.json({ error: "Comments could not be loaded." }, { status: 503 });
}
