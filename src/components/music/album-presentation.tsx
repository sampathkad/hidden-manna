import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Album } from "@/lib/music";
import styles from "./music.module.css";

export function AlbumPresentation({ album, detail = false, immersive = false, children }: { album: Album; detail?: boolean; immersive?: boolean; children?: ReactNode }) {
  const Heading = detail ? "h1" : "h2";
  return (
    <div className={`${styles.identity} ${immersive ? styles.immersive : ""}`}>
      <Image {...album.artwork} alt={album.artwork.alt} sizes="(min-width: 64rem) 400px, (min-width: 40rem) 360px, 90vw" className={styles.artwork} />
      <div>
        {immersive && <p className={styles.eyebrow}>Hidden Manna Music</p>}
        <Heading className={styles.albumTitle}>{detail ? album.title : <Link href={`/music/${album.slug}`}>{album.title}</Link>}</Heading>
        <p className={styles.subtitle}>{album.subtitle}</p>
        {album.release && <p className={styles.release}>Release date <time dateTime={album.release.date}>{album.release.displayDate}</time></p>}
        {album.description && <p className={styles.description}>{album.description}</p>}
        {children}
        {!detail && <Link className={styles.textLink} href={`/music/${album.slug}`}>Explore {album.title} <span aria-hidden="true">→</span></Link>}
      </div>
    </div>
  );
}

export function MusicTrackList({ album }: { album: Album }) {
  return (
    <ol className={styles.tracks} role="list" aria-label={`${album.title} track sequence`}>
      {album.tracks.map((song) => <li key={song.slug}>
        <Link href={`/music/${album.slug}/${song.slug}`}>
          <span className={styles.number} aria-hidden="true">{String(song.trackNumber).padStart(2, "0")}</span>
          <span>{song.title}</span>
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </li>)}
    </ol>
  );
}
