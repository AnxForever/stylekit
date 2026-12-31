import { resolveStyleDelivery } from "@/lib/style-delivery";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const delivery = await resolveStyleDelivery(slug);
  const style = delivery?.style;

  if (!style) {
    return NextResponse.json(
      { error: "Style not found" },
      { status: 404 }
    );
  }

  const history = delivery.capabilities.versioning;
  if (!history) {
    return NextResponse.json(
      { error: "No version history found" },
      { status: 404 }
    );
  }

  const requestedVersion = request.nextUrl.searchParams.get("version");

  // If a specific version is requested, validate it exists
  if (requestedVersion) {
    const versionEntry = history.versions.find(
      (v) => v.version === requestedVersion
    );
    if (!versionEntry && requestedVersion !== history.current) {
      return NextResponse.json(
        { error: `Version ${requestedVersion} not found for style ${slug}` },
        { status: 404 }
      );
    }

    // The current content is available even when no release was recorded.
    const { tokens, recipes } = delivery.capabilities;

    return NextResponse.json({
      slug,
      version: requestedVersion,
      date: versionEntry?.date ?? null,
      changes: versionEntry?.changes ?? [],
      tokens: tokens || null,
      recipes: recipes
        ? { styleSlug: recipes.styleSlug, recipes: recipes.recipes }
        : null,
    });
  }

  // No version param: return full version history
  return NextResponse.json({
    slug,
    current: history.current,
    versions: history.versions,
  });
}
