"use client";
import { useEffect, useState } from "react";
import type { ReleaseConfiguration } from "@/lib/music";
import { getReleaseState } from "@/lib/release";
export function AlbumRelease({ release }: { release: ReleaseConfiguration }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const tick = () => setNow(Date.now()); const first = window.setTimeout(tick, 0); const timer = window.setInterval(tick, 1000); return () => { window.clearTimeout(first); window.clearInterval(timer); }; }, []);
  const released = now !== null && getReleaseState(now, Date.parse(release.countdownTarget)).released;
  return <p>{released ? "Available now" : <>Releases <time dateTime={release.date}>{release.displayDate}</time></>}</p>;
}
