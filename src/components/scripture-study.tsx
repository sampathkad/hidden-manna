import Link from "next/link";
import { getMusicUrl, type Album, type StudySong } from "@/lib/music";
import { Container } from "./container";
import styles from "./scripture-study.module.css";

export function ScriptureStudy({ album, song }: { album: Album; song: StudySong }) {
  const context = song.scriptureContext;
  return <div className={styles.page}><Container>
    <nav className={styles.back} aria-label="Scripture collection"><Link href="/lyrics-scripture">← Back to Lyrics &amp; Scripture</Link></nav>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>Scripture to Sound · Track {String(song.trackNumber).padStart(2, "0")}</p>
      <h1>{song.title}</h1>
      <div className={styles.identity}><p>From <Link href={`/music/${album.slug}`}>{album.title}</Link></p><p>{album.subtitle}</p></div>
    </header>
    <div className={styles.progression}>
      <section className={styles.scripture} aria-labelledby="scripture-heading"><h2 id="scripture-heading"><span aria-hidden="true">01</span> Scripture</h2><p>{context.scripture}</p></section>
      <section aria-labelledby="message-heading"><h2 id="message-heading"><span aria-hidden="true">02</span> Message</h2><p className={styles.message}>{context.message}</p></section>
      <section aria-labelledby="music-heading"><h2 id="music-heading"><span aria-hidden="true">03</span> Music</h2><div><p className={styles.music}><em>{song.title}</em> {context.music}</p><Link className={styles.action} href={getMusicUrl(song)}>Explore the song <span aria-hidden="true">→</span></Link></div></section>
    </div>
    <nav className={styles.return} aria-label="Return to collection"><Link href="/lyrics-scripture">Explore Lyrics &amp; Scripture <span aria-hidden="true">↗</span></Link></nav>
  </Container></div>;
}
