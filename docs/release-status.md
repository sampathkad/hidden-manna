# Phase 2B: release status

`src/lib/release.ts` centralizes the approved album title and date (`2026-10-09`), display date, timing assumption, and future destinations. No outbound destinations have been supplied.

## Approved provisional timing decision

The official date is October 9, 2026. William approved the start of that calendar date in America/Chicago: `2026-10-09T00:00:00-05:00` (05:00 UTC) as a provisional boundary. This is not a confirmed distributor release time. The assumption is documented only in code and these notes, never displayed to visitors. Update the centralized target and timezone if an official time is confirmed. The public pre-release text is “Releases October 9, 2026.”

## Behavior

The server and first client render show the approved date and dashes, never a build-time countdown. The browser initializes from its clock after hydration, recalculates once per second, and refreshes when tab visibility changes. Client clock accuracy is required. Days/hours/minutes/seconds use ceiling-rounded remaining seconds so the final fraction of a second cannot show four zero values. At or after the target, the component replaces the timer with “Available now.” No streaming availability is independently checked.

The timer explicitly has `aria-live="off"`; screen readers can read the labeled values without unsolicited second-by-second announcements. Fixed grid columns, tabular numerals, and a reserved display height stabilize the layout. No animations are introduced. The date remains available without JavaScript, but live status requires it.

`ReleaseStatus` accepts a release configuration; approved destinations can later populate its empty destinations array. The current component generates no outbound links.

## Verification

Run `node --experimental-strip-types --test tests/release.test.mjs` for countdown arithmetic, fractional-second, exact-boundary, post-release, timezone-offset, and invalid timestamp checks. Standard project lint, TypeScript, and production build checks apply.
