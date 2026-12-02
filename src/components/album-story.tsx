import { Container } from "./container";
import styles from "./album-story.module.css";

export function AlbumStory() {
  return (
    <section className={styles.section} aria-labelledby="album-story-title">
      <Container>
        <div className={styles.editorial}>
          <header className={styles.heading}>
            <p className={styles.eyebrow}>The Story Behind the Album</p>
            <h2 id="album-story-title">From Scripture<br />to Sound</h2>
            <span className={styles.rule} aria-hidden="true" />
          </header>
          <div className={styles.body}>
            <p><strong>On This Mountain</strong> was created from a desire to bring the message of biblical fulfillment into a new medium—music shaped by Scripture, covenant, prophecy, and the completed work of God.</p>
            <p>From Genesis to Revelation, Scripture tells a unified story: creation, covenant, sin and death, promise and judgment, redemption, a new creation, and restored access to the Tree of Life. <strong>On This Mountain</strong> gives musical expression to that story.</p>
            <p>Each song explores a dimension of that journey—from the prophetic hope of death being swallowed up in victory, to the coming of Christ, the establishment of the Kingdom, the house not made with hands, covenantal transformation, and the glory of God&apos;s completed work.</p>
            <p className={styles.vision}>This is the vision behind <strong>Hidden Manna Music</strong>:</p>
            <div className={styles.statement}>
              <p>Scripture becomes message.</p>
              <p>Message becomes music.</p>
              <p>Music carries the message forward.</p>
            </div>
          </div>
        </div>
        <p className={styles.closing}>On This Mountain — The Soundtrack to Covenant Fulfillment</p>
      </Container>
    </section>
  );
}
