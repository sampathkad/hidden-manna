import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { albums, getAlbum, hasScriptureStudy } from "@/lib/music";
import { Container } from "@/components/container";
import { FeaturedAudio } from "@/components/featured-audio";
import { AlbumPresentation, MusicTrackList } from "@/components/music/album-presentation";
import { AlbumRelease } from "@/components/music/album-release";
import styles from "@/components/music/music.module.css";
type Props = { params: Promise<{ albumSlug: string }> };
export function generateStaticParams() { return albums.map(({ slug }) => ({ albumSlug: slug })); }
async function resolveAlbum(params: Props["params"]) { const album = getAlbum((await params).albumSlug); if (!album) notFound(); return album; }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const album = await resolveAlbum(params); return { title: { absolute: album.title + " — Hidden Manna Music" }, description: album.editorial?.introduction[0] ?? album.subtitle }; }
export default async function AlbumPage({ params }: Props) {
  const album = await resolveAlbum(params);
  const copy = album.editorial;
  const previewTrack = album.tracks.find((song) => song.preview);
  return <div className={styles.experience}>
    <Container className={styles.page}>
      <nav className={styles.breadcrumbs} aria-label="Music navigation"><Link href="/music">Back to Music</Link></nav>
      <AlbumPresentation album={album} detail immersive>
        {album.release && <div className={styles.releaseState}><AlbumRelease release={album.release} /></div>}
        <div className={styles.actions}>
          {previewTrack && <a href="#album-preview">Hear the Preview <span aria-hidden="true">↓</span></a>}
          <Link href="/#release-updates">Get Release Updates <span aria-hidden="true">→</span></Link>
        </div>
      </AlbumPresentation>
      {copy && <div className={styles.introduction}>{copy.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>}
    </Container>
    {previewTrack?.preview && <FeaturedAudio id="album-preview" title={previewTrack.title} albumTitle={album.title} subtitle={album.subtitle} src={previewTrack.preview.src} label={previewTrack.preview.label} />}
    <Container>
      <section className={styles.journey} aria-labelledby="album-journey-heading">
        {copy && <header className={styles.editorialHeader}><p className={styles.eyebrow}>{copy.journey.eyebrow}</p><h2 id="album-journey-heading">{copy.journey.heading}</h2><p>{copy.journey.body}</p></header>}
        {!copy && <h2 id="album-journey-heading">{album.title}</h2>}
        <MusicTrackList album={album} />
        {copy && <p className={styles.closing}>{copy.journey.closing}</p>}
      </section>
      {copy && <section className={styles.philosophy} aria-labelledby="album-philosophy-heading"><div className={styles.editorialHeader}><p className={styles.eyebrow}>{copy.philosophy.eyebrow}</p><h2 id="album-philosophy-heading">{copy.philosophy.heading}</h2><p>{copy.philosophy.body}</p>{album.tracks.some(hasScriptureStudy) && <Link className={styles.textLink} href="/lyrics-scripture">Explore Lyrics &amp; Scripture <span aria-hidden="true">→</span></Link>}</div><div className={styles.progression}>{copy.philosophy.progression.map((line) => <p key={line}>{line}</p>)}</div></section>}
    </Container>
  </div>;
}
