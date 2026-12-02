"use client";

import { useEffect, useState } from "react";
import { albumRelease } from "@/lib/release";
import { getListeningState } from "@/lib/listening";
import { Container } from "./container";
import styles from "./listen-section.module.css";

export function ListenSection() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setNow(Date.now());
    const initial = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const { released, links } = getListeningState(now);

  return (
    <section className={styles.section} aria-labelledby="listen-title">
      <Container>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Listen</p>
          <h2 id="listen-title">On This Mountain</h2>
          <p className={styles.subtitle}>The Soundtrack to Covenant Fulfillment</p>
          <p className={styles.body}>{released === false
            ? `The full album arrives ${albumRelease.displayDate}. Until then, hear a 90-second preview of the title track and sign up for release updates from Hidden Manna Music.`
            : "Hear a 90-second preview of the title track and sign up for release updates from Hidden Manna Music."}</p>
          {links.length > 0 && <ul className={styles.destinations}>
            {links.map(({ platform, url, accessibleLabel }) => <li key={url}><a href={url} aria-label={accessibleLabel}>{platform}</a></li>)}
          </ul>}
          <div className={styles.actions}>
            <a href="#featured-song" className={styles.primary}>Hear the Preview</a>
            <a href="#release-updates" className={styles.secondary}>Get Release Updates</a>
          </div>
        </div>
      </Container>
    </section>
  );
}
