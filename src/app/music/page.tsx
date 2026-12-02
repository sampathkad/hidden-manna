import type { Metadata } from "next";
import { albums } from "@/lib/music";
import { Container } from "@/components/container";
import { AlbumPresentation, MusicTrackList } from "@/components/music/album-presentation";
import styles from "@/components/music/music.module.css";

export const metadata: Metadata = {
  title: "Music",
  description: "Explore music shaped by Scripture, covenant, prophecy, and the story of fulfillment.",
};

export default function MusicPage() {
  return <Container className={styles.page}>
    <header className={styles.intro}>
      <p className={styles.eyebrow}>Music</p>
      <h1>Scripture to Sound</h1>
      <p className={styles.description}>Explore music shaped by Scripture, covenant, prophecy, and the story of fulfillment.</p>
    </header>
    {albums.map((album) => <section key={album.slug} className={styles.album} aria-label={album.title}>
      <AlbumPresentation album={album} />
      <MusicTrackList album={album} />
    </section>)}
  </Container>;
}
