import Image from "next/image";
import Link from "next/link";
import { getSongNeighbors, getStudyUrl, type Album, type Song } from "@/lib/music";
import { Container } from "@/components/container";
import { FeaturedAudio } from "@/components/featured-audio";
import styles from "./song-experience.module.css";

export function SongExperience({ album, song }: { album: Album; song: Song }) {
  const { previous, next } = getSongNeighbors(album, song);
  const context = song.scriptureContext;
  const studyUrl = getStudyUrl(song);
  const albumUrl = `/music/${album.slug}`;
  return <div className={styles.page}>
    <Container>
      <nav aria-label="Album navigation" className={styles.back}><Link href={albumUrl}>← Back to album</Link></nav>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Hidden Manna Music · Track {String(song.trackNumber).padStart(2, "0")}</p>
          <h1>{song.title}</h1>
          <div className={styles.albumIdentity}><p>From the album <Link href={albumUrl}>{album.title}</Link></p><p>{album.subtitle}</p></div>
          {song.description && <p className={styles.body}>{song.description}</p>}
          {song.preview && <a className={styles.previewLink} href="#song-preview">Hear the {song.preview.label.toLowerCase()} <span aria-hidden="true">↓</span></a>}
        </div>
        <Image {...album.artwork} alt={album.artwork.alt} sizes="(min-width: 64rem) 360px, (min-width: 40rem) 280px, 80vw" className={styles.artwork} />
      </header>
    </Container>
    {song.preview && <FeaturedAudio id="song-preview" title={song.title} albumTitle={album.title} subtitle={album.subtitle} src={song.preview.src} label={song.preview.label} />}
    <Container>
      {context && <section className={styles.context} aria-labelledby="song-context-title">
        <div><p className={styles.eyebrow}>Scripture to Sound</p><h2 id="song-context-title">{context.scripture}</h2></div>
        <div className={styles.contextCopy}><p>{context.message}</p><p><em>{song.title}</em> {context.music}</p>{studyUrl && <Link className={styles.previewLink} href={studyUrl}>Explore the Scripture behind the song <span aria-hidden="true">→</span></Link>}</div>
      </section>}
      {album.editorial && <aside className={styles.albumContext} aria-label="Album context"><p className={styles.eyebrow}>The Album Journey</p><p>{album.editorial.journey.body}</p></aside>}
      <nav className={styles.sequence} aria-label="Track navigation">
        {previous && <Link href={`${albumUrl}/${previous.slug}`} className={styles.previous}><span>← Previous track · {String(previous.trackNumber).padStart(2, "0")}</span><strong>{previous.title}</strong></Link>}
        {next && <Link href={`${albumUrl}/${next.slug}`} className={styles.next}><span>Next track · {String(next.trackNumber).padStart(2, "0")} →</span><strong>{next.title}</strong></Link>}
      </nav>
    </Container>
  </div>;
}
