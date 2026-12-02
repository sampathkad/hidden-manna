export type ReleaseDestination = { label: string; href: string };

export const albumRelease = {
  title: "On This Mountain",
  date: "2026-10-09",
  displayDate: "October 9, 2026",
  timeZone: "America/Chicago",
  // October 9, 2026 is the confirmed release date. William approved midnight
  // America/Chicago as a provisional calendar-date boundary only, NOT a confirmed
  // distributor release time. Update this centralized target/timeZone if confirmed.
  // Chicago is on CDT (UTC−05:00) on this date. Keep date/offset aligned if changed.
  countdownTarget: "2026-10-09T00:00:00-05:00",
  destinations: [] as ReleaseDestination[],
};

export function getReleaseState(now: number, target: number) {
  if (!Number.isFinite(now) || !Number.isFinite(target)) throw new Error("Invalid release timestamp");
  if (now >= target) return { released: true as const };
  const total = Math.ceil((target - now) / 1000);
  return {
    released: false as const,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

