import { albumTracks } from "@/lib/album-tracks";
import { Container } from "./container";
import styles from "./album-journey.module.css";

export function AlbumJourney() {
  return (
    <section className={styles.section} aria-labelledby="album-journey-title">
      <Container>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>The Album Journey</p>
          <h2 id="album-journey-title">10 Songs. One Story.</h2>
          <p className={styles.description}><em>On This Mountain</em> unfolds as a musical journey through promise, prophecy, judgment, Kingdom, transformation, worship, and fulfillment.</p>
        </header>
        <ol className={styles.tracks} role="list" aria-label="On This Mountain album sequence">
          {albumTracks.map((title, index) => (
            <li key={title}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.trackTitle}>{title}</span>
            </li>
          ))}
        </ol>
        <p className={styles.closing}>From the promise of victory to the praise of the Great I Am, the journey is one story of fulfillment.</p>
      </Container>
    </section>
  );
}
