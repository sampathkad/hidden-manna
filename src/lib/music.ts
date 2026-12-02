import { scriptureTracks, type ScriptureTrack } from "./scripture-tracks";
import { albumTracks } from "./album-tracks";
import { albumRelease } from "./release";
import { listeningDestinations, type ListeningDestination } from "./listening";

export type ReleaseConfiguration = {
  date: string;
  displayDate: string;
  countdownTarget: string;
  timeZone: string;
};

export type Song = {
  trackNumber: number;
  slug: string;
  title: string;
  albumSlug: string;
  description?: string;
  durationSeconds?: number;
  preview?: { src: string; label: string };
  scriptureReferences?: readonly string[];
  scriptureContext?: ScriptureTrack;
  study?: {
    sections: readonly { heading: string; body: string }[];
    links?: readonly { label: string; href: string }[];
  };
  lyrics?: string;
  listeningDestinations?: readonly ListeningDestination[];
  credits?: readonly { role: string; name: string }[];
};

export type Album = {
  slug: string;
  title: string;
  subtitle: string;
  artwork: { src: string; alt: string; width: number; height: number };
  editorial?: { introduction: readonly string[]; journey: { eyebrow: string; heading: string; body: string; closing: string }; philosophy: { eyebrow: string; heading: string; body: string; progression: readonly string[] } };
  description?: string;
  release?: ReleaseConfiguration;
  tracks: readonly Song[];
  listeningDestinations: readonly ListeningDestination[];
};

function songSlug(title: string) {
  return title.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const albumSlug = "on-this-mountain";

// Existing approved sources remain authoritative; no parallel release clock or tracklist.
export const albums: readonly Album[] = [{
  slug: albumSlug,
  title: albumRelease.title,
  subtitle: "The Soundtrack to Covenant Fulfillment",
  artwork: {
    src: "/images/on-this-mountain-cover.jpg",
    alt: "On This Mountain album cover: a mountain and golden city illuminated by radiant light, framed in gold.",
    width: 3000,
    height: 3000,
  },
  editorial: {
    introduction: ["On This Mountain brings the message of biblical fulfillment into music shaped by Scripture, covenant, prophecy, and the completed work of God.", "From Genesis to Revelation, the album follows the biblical story through promise, judgment, Kingdom, transformation, worship, and fulfillment."],
    journey: { eyebrow: "The Album Journey", heading: "10 Songs. One Story.", body: "On This Mountain unfolds as a musical journey through promise, prophecy, judgment, Kingdom, transformation, worship, and fulfillment.", closing: "From the promise of victory to the praise of the Great I Am, the journey is one story of fulfillment." },
    philosophy: { eyebrow: "Scripture to Sound", heading: "The Message Behind the Music", body: "Every song begins somewhere deeper than melody. Biblical texts provide the foundation; their message shapes the theme; music gives that message another way to be heard.", progression: ["Scripture becomes message.", "Message becomes music.", "Music carries the message forward."] },
  },
  release: albumRelease,
  listeningDestinations,
  tracks: albumTracks.map((title, index) => ({
    trackNumber: index + 1,
    slug: songSlug(title),
    title,
    albumSlug,
    scriptureContext: scriptureTracks.find((context) => context.title === title),
    ...(index === 0 ? { preview: { src: "/audio/on-this-mountain-preview.m4a", label: "90-Second Preview" } } : {}),
  })),
}];

export function getAlbum(slug: string) { return albums.find((album) => album.slug === slug); }
export function getSong(album: Album, slug: string) { return album.tracks.find((song) => song.slug === slug); }

export type StudySong = Song & { scriptureContext: ScriptureTrack };
export function hasScriptureStudy(song: Song): song is StudySong {
  return song.scriptureContext !== undefined;
}
export function getStudyUrl(song: Song) {
  return hasScriptureStudy(song) ? `/lyrics-scripture/${song.slug}` : undefined;
}
export function getMusicUrl(song: Song) { return `/music/${song.albumSlug}/${song.slug}`; }
export function getScriptureStudies() {
  return albums.flatMap((album) => album.tracks.filter(hasScriptureStudy).map((song) => ({ album, song })));
}
export function getScriptureStudy(slug: string) {
  return getScriptureStudies().find(({ song }) => song.slug === slug);
}

export function getSongNeighbors(album: Album, song: Song) {
  const index = album.tracks.findIndex((track) => track.slug === song.slug);
  return { previous: index > 0 ? album.tracks[index - 1] : undefined, next: index >= 0 ? album.tracks[index + 1] : undefined };
}
