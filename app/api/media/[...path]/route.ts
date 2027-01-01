import { verifiedMediaUrl } from "@/lib/storage/media-index";
import { legacyMediaSource } from "@/lib/storage/media-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const ref = (await params).path.join("/");
  const source = legacyMediaSource(ref);
  if (!source) return new Response("Not found", { status: 404 });

  const verified = await verifiedMediaUrl(ref);
  const version = new URL(request.url).searchParams.get("v");
  const suffix = ref.includes("/avatars/") && version && /^\d{1,20}$/.test(version) ? "?v=" + version : "";
  return new Response(null, {
    status: 307,
    headers: {
      Location: verified ?? source + suffix,
      "Cache-Control": verified && !ref.startsWith("local/") ? "public, max-age=300" : "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
