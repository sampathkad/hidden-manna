import { albumRelease, getReleaseState } from "./release";

export type ListeningDestination = {
  platform: string;
  url: string;
  accessibleLabel: string;
};

// Add only William-approved album listening destinations. No speculative URLs.
export const listeningDestinations: ListeningDestination[] = [];

export function getListeningState(now: number | null, destinations = listeningDestinations) {
  const released = now === null ? null : getReleaseState(now, Date.parse(albumRelease.countdownTarget)).released;
  const links = released ? destinations.filter(({ url }) => {
    try { return new URL(url).protocol === "https:"; } catch { return false; }
  }) : [];
  return { released, links };
}
