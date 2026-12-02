# Phase 3A music foundation

`src/lib/music.ts` defines Album and Song types, the initial approved album, and lookups. It composes the existing canonical `album-tracks.ts` sequence, `release.ts` configuration, and `listening.ts` destination array. The homepage is not refactored or redesigned.

## Routes and reuse

- `/music`: catalog; maps albums using shared AlbumPresentation and MusicTrackList components.
- `/music/[albumSlug]`: album identity and ordered track links.
- `/music/[albumSlug]/[songSlug]`: intentionally minimal song identity, parent navigation, and artwork.
- All approved routes are statically generated. Unknown album/song slugs use Next.js not-found handling.
- Metadata comes from approved album/song data. Existing site-wide noindex policy remains intact until launch review.

Only the title track has preview data, pointing to the unchanged approved M4A. Its song page links to the existing homepage player rather than adding a second audio experience. Other songs have no preview controls. Preview duration is not used as a full-song duration.

## Missing content and future expansion

Song description, durationSeconds, scriptureReferences, lyrics, listeningDestinations, and credits are optional. None are populated with speculative content. Optional album description and release configuration permit future approved records without public placeholder cards. The three existing homepage Scripture/Message/Music entries remain untouched; this phase does not start Lyrics & Scripture.

Add a future approved album to `albums` with its own slug, approved artwork, ordered tracks, and optional release configuration. The catalog and dynamic route generators discover it automatically. Song slugs are unique within their parent album; public titles retain approved spelling/case. Keep existing published slugs stable if titles are later edited.

Album/song listening destinations support platform, URL, and accessibleLabel through the existing ListeningDestination type. The current album references the existing empty approved-destinations array. No route renders platform controls in this foundation. When destinations are approved, add the values and connect a shared renderer; gate availability separately from release time, using the existing release helper with the album's configuration. Never infer a link from a calendar boundary.

## Review scope

This is a catalog and route foundation, not final song-page content. Review the nested URL convention, minimal song presentation, and title-track link to the existing preview before extending the experience. No CMS, database, dependencies, asset modifications, or Phase 3B/4 work is included.
