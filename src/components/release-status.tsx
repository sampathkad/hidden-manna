"use client";

import { useEffect, useState } from "react";
import { albumRelease, getReleaseState } from "@/lib/release";
import { Container } from "./container";
import styles from "./release-status.module.css";

export function ReleaseStatus({ release = albumRelease }: { release?: typeof albumRelease }) {
  const [now, setNow] = useState<number | null>(null);
  const target = Date.parse(release.countdownTarget);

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

  const state = now === null ? null : getReleaseState(now, target);
  return (
    <section className={styles.section} aria-labelledby="release-title">
      <Container className={styles.inner}>
        <div>
          <h2 id="release-title" className={styles.title}>{release.title}</h2>
          <p className={styles.date}>
            {state?.released ? "Released " : "Releases "}
            <time dateTime={release.date}>{release.displayDate}</time>
          </p>
        </div>
        <div className={styles.display}>
          {state?.released ? (
            <div className={styles.available}>
              <p className={styles.availableText}>Available now</p>
              {release.destinations.length > 0 && <ul className={styles.links}>
                {release.destinations.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
              </ul>}
            </div>
          ) : (
            <div role="timer" aria-live="off" aria-label="Time until the release date">
              <dl className={styles.countdown}>
                {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
                  <div key={unit} className={styles.unit}>
                    <dt>{unit}</dt>
                    <dd>{state === null ? "—" : String(state[unit]).padStart(2, "0")}</dd>
                  </div>
                ))}
              </dl>
              {state === null && <span className="sr-only">Live countdown loads when JavaScript is available.</span>}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

