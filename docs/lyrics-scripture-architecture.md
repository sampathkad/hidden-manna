# Lyrics & Scripture — Phase 4A

## Phase 4B extension

`/lyrics-scripture/[songSlug]` uses `getScriptureStudies` to generate only entries with approved `scriptureContext`. The `hasScriptureStudy` type guard narrows Song to StudySong, keeping identity and context in the existing model. `getScriptureStudy` resolves the same collection for page rendering and metadata. Explicit `notFound()` rejects unavailable or invalid slugs, avoiding internal fallback errors observed with `dynamicParams = false` in the installed Next.js version. Current approved slugs are unique; future albums with colliding song slugs will require an explicit routing decision before publication.

`getStudyUrl` centralizes availability and study destinations; `getMusicUrl` derives the existing music destination from song identity. No new content fields or study values are populated. Optional deeper material and lyrics remain absent.

The shared ScriptureStudy component presents numbered Scripture, Message, and Music sections with the exact existing approved text. Collection links now lead to studies without layout changes. Eligible music pages add one contextual study link. There is no duplicated audio or artwork. Navigation uses a return to the collection and a corresponding music-page link; study-to-study navigation is deliberately omitted to keep this short, focused reading experience simple.

## Phase 4A baseline (before the extension above)

The dedicated `/lyrics-scripture` route replaces the navigation placeholder. The generic `[slug]` route excludes it from static generation. No song study routes were introduced in Phase 4A.

`ScriptureCollection` receives the existing typed Album. Track identity, sequence, artwork, subtitle, release date, and song destinations derive from the centralized music model. It renders only tracks with existing `scriptureContext`, preserving their album order. The approved `scripture-tracks.ts` source remains authoritative for the three entries; no copy is duplicated.

Song already supports optional lyrics, Scripture references, and Scripture/message context. An optional `study` field adds typed sections (heading/body) and optional labeled links for future approved study material. No study values are populated or rendered in Phase 4A. Missing lyrics and other content remain absent, with no placeholder or availability claim. Existing song identity and album relationships are reused rather than copied into a second model.

The main page presents Scripture, Message, and Music as a semantic description list for each featured song. Links lead to existing Phase 3C music routes. Album and catalog links return visitors to the music; no audio player is duplicated. Scoped styles reuse the existing design tokens and global keyboard-focus and reduced-motion rules.
