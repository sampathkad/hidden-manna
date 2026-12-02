"use client";

import { useRef, useState } from "react";
import { Container } from "./container";
import styles from "./featured-audio.module.css";

function formatTime(seconds: number) {
  const value = Math.max(0, Math.floor(seconds));
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}

type FeaturedAudioProps = { title?: string; albumTitle?: string; subtitle?: string; src?: string; label?: string; id?: string };
export function FeaturedAudio({ title = "On This Mountain", albumTitle = "On This Mountain", subtitle = "The Soundtrack to Covenant Fulfillment", src = "/audio/on-this-mountain-preview.m4a", label = "90-Second Preview", id = "featured-song" }: FeaturedAudioProps = {}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  async function togglePlayback() {
    const media = audio.current;
    if (!media) return;
    if (!media.paused) { media.pause(); return; }
    try {
      setError("");
      if (media.ended) media.currentTime = 0;
      await media.play();
    } catch {
      setError("Playback could not start. Please try again or use another browser.");
    }
  }

  return (
    <section id={id} tabIndex={-1} className={styles.section} aria-labelledby={`${id}-title`}>
      <Container className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>Scripture to Sound</p>
          <h2 id={`${id}-title`} className={styles.title}>{title}</h2>
          <p className={styles.description}>From the album {albumTitle} — {subtitle}</p>
        </div>
        <div className={styles.player} role="group" aria-label={`${title} audio preview`}>
          <p className={styles.designation}>{label}</p>
          <audio ref={audio} src={src} preload="metadata" controlsList="nodownload" onLoadedMetadata={(event) => {
            const length = event.currentTarget.duration;
            if (Number.isFinite(length)) setDuration(length);
          }} onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onEnded={(event) => { setPlaying(false); setPosition(event.currentTarget.duration); }}
            onError={() => { setPlaying(false); setError("This preview could not be loaded or played in this browser."); }} />
          <div className={styles.controls}>
            <button type="button" className={styles.play} onClick={togglePlayback}
              aria-label={`${playing ? "Pause" : "Play"} ${title} preview`}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
                {playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="m7 3 14 9-14 9z" />}
              </svg>
            </button>
            <div className={styles.timeline}>
              <label className="sr-only" htmlFor={`${id}-progress`}>Seek within {title} preview</label>
              <input id={`${id}-progress`} className={styles.seek} type="range" min="0" max={duration || 1} step="0.1"
                value={Math.min(position, duration || 1)} disabled={!duration}
                aria-valuetext={`${formatTime(position)} of ${duration ? formatTime(duration) : "duration loading"}`}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  if (audio.current) audio.current.currentTime = value;
                  setPosition(value);
                }} />
              <div className={styles.time} aria-live="off">
                <span><span className="sr-only">Current time </span>{formatTime(position)}</span>
                <span><span className="sr-only">Total duration </span>{duration ? formatTime(duration) : "—:—"}</span>
              </div>
            </div>
          </div>
          <p role="status" className={styles.error}>{error}</p>
          <noscript><p>Enable JavaScript to use the audio preview controls.</p></noscript>
        </div>
      </Container>
    </section>
  );
}
