import Image from "next/image";
import Link from "next/link";
import { getStudyUrl, type Album } from "@/lib/music";
import { Container } from "./container";
import styles from "./scripture-collection.module.css";

export function ScriptureCollection({ album }: { album: Album }) {
  const albumUrl = `/music/${album.slug}`;
  return <div className={styles.page}>
    <Container>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Lyrics &amp; Scripture</p>
        <h1>The Scripture Behind the Songs</h1>
        <p className={styles.intro}>Every song begins somewhere deeper than melody. Explore the biblical texts and messages that shape the music of Hidden Manna Music.</p>
      </header>
      <ol className={styles.progression} aria-label="Scripture to Sound">
        {album.editorial?.philosophy.progression.map((line, index) => <li key={line}><span aria-hidden="true">0{index + 1}</span>{line}</li>)}
      </ol>
      <section className={styles.album} aria-labelledby="collection-title">
        <Image {...album.artwork} alt={album.artwork.alt} sizes="(min-width: 40rem) 200px, 160px" className={styles.artwork} />
        <div><p className={styles.eyebrow}>The Collection</p><h2 id="collection-title">{album.title}</h2><p className={styles.subtitle}>{album.subtitle}</p>{album.release && <p className={styles.date}>Release date · {album.release.displayDate}</p>}<Link className={styles.link} href={albumUrl}>Explore the album <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section aria-labelledby="entries-title" className={styles.entries}>
        <div className={styles.sectionHeading}><p className={styles.eyebrow}>Scripture to Sound</p><h2 id="entries-title">From the text to the song</h2></div>
        {album.tracks.map((song) => song.scriptureContext && <article key={song.slug} className={styles.entry} aria-labelledby={`${song.slug}-title`}>
          <header><p className={styles.eyebrow}>Track {String(song.trackNumber).padStart(2, "0")}</p><h3 id={`${song.slug}-title`}>{song.title}</h3><Link className={styles.link} href={getStudyUrl(song)!}>Explore {song.title} <span aria-hidden="true">↗</span></Link></header>
          <dl className={styles.reading}>
            <div><dt>Scripture</dt><dd className={styles.reference}>{song.scriptureContext.scripture}</dd></div>
            <div><dt>Message</dt><dd>{song.scriptureContext.message}</dd></div>
            <div><dt>Music</dt><dd><em>{song.title}</em> {song.scriptureContext.music}</dd></div>
          </dl>
        </article>)}
      </section>
      <nav className={styles.return} aria-label="Continue into the music"><p className={styles.eyebrow}>Carry the message forward</p><Link href={albumUrl}>Return to {album.title} <span aria-hidden="true">→</span></Link><Link className={styles.link} href="/music">Explore all music</Link></nav>
    </Container>
  </div>;
}
