import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AlbumDetail } from "../../_components/album-detail";
import { TemplateChrome } from "../../_components/template-chrome";
import { ALBUMS, getAlbum } from "../../_data";

export function generateStaticParams() {
  return ALBUMS.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const album = getAlbum(slug);
  return album
    ? {
        title: `${album.title} — Music Player`,
        description: `${album.title} by ${album.artist}, ${album.tracks.length} tracks.`,
      }
    : { title: "Album not found — Music Player" };
}

export default async function AlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) notFound();

  const index = ALBUMS.findIndex((entry) => entry.slug === album.slug);
  const previous = index > 0 ? ALBUMS[index - 1] : undefined;
  const next = index < ALBUMS.length - 1 ? ALBUMS[index + 1] : undefined;

  return (
    <TemplateChrome active="library">
      <AlbumDetail album={album} previous={previous} next={next} />
    </TemplateChrome>
  );
}
