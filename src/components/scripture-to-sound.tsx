import Link from "next/link";
import { scriptureTracks, type ScriptureTrack } from "@/lib/scripture-tracks";
import { Container } from "./container";
import styles from "./scripture-to-sound.module.css";

function TrackProgression({ track, index }: { track: ScriptureTrack; index: number }) {
  return (
    <li className={styles.track}>
      <div className={styles.trackHeading}>
        <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <h3>{track.title}</h3>
      </div>
      <dl className={styles.progression}>
        <div className={styles.stage}>
          <dt>Scripture <span aria-hidden="true">→</span></dt>
          <dd className={styles.reference}>{track.scripture}</dd>
        </div>
        <div className={styles.stage}>
          <dt>Message <span aria-hidden="true">→</span></dt>
          <dd>{track.message}</dd>
        </div>
        <div className={styles.stage}>
          <dt>Music</dt>
          <dd><em>{track.title}</em> {track.music}</dd>
        </div>
      </dl>
    </li>
  );
}

export function ScriptureToSound() {
  return (
    <section className={styles.section} aria-labelledby="scripture-to-sound-title">
      <Container>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>The Scripture Behind the Music</p>
            <h2 id="scripture-to-sound-title">Scripture to Sound</h2>
          </div>
          <p className={styles.summary}>Every song begins somewhere deeper than melody. Biblical texts provide the foundation; their message shapes the theme; music gives that message another way to be heard.</p>
        </header>
        <ol className={styles.tracks}>
          {scriptureTracks.map((track, index) => <TrackProgression key={track.title} track={track} index={index} />)}
        </ol>
        <div className={styles.close}>
          <p>The text is the foundation.<br />The message gives it meaning.<br />The music carries it forward.</p>
          <Link href="/music" className={styles.link}>Explore the Music <span aria-hidden="true">→</span></Link>
        </div>
      </Container>
    </section>
  );
}
