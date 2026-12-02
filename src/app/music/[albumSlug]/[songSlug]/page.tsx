import type { Metadata } from "next";


import { notFound } from "next/navigation";
import { albums, getAlbum, getSong } from "@/lib/music";
import { SongExperience } from "@/components/music/song-experience";


type Props = { params: Promise<{ albumSlug: string; songSlug: string }> };
export function generateStaticParams() {
  return albums.flatMap((album) => album.tracks.map((song) => ({ albumSlug: album.slug, songSlug: song.slug })));
}
async function resolveSong(params: Props["params"]) {
  const { albumSlug, songSlug } = await params;
  const album = getAlbum(albumSlug);
  if (!album) notFound();
  const song = getSong(album, songSlug);
  if (!song) notFound();
  return { album, song };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { album, song } = await resolveSong(params);
  return { title: { absolute: `${song.title} — Hidden Manna Music` }, description: song.scriptureContext ? `${song.title} ${song.scriptureContext.music}` : `${album.title} — ${album.subtitle}` };
}
export default async function SongPage({ params }: Props) {
  const { album, song } = await resolveSong(params);
  return <SongExperience album={album} song={song} />;
}
