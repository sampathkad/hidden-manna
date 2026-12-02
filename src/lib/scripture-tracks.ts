export type ScriptureTrack = {
  title: string;
  scripture: string;
  message: string;
  music: string;
};

// Approved representative tracks, not the complete album tracklist.
// `music` follows the emphasized track title, preserving the approved copy.
export const scriptureTracks: ScriptureTrack[] = [
  {
    title: "On This Mountain",
    scripture: "Isaiah 25:6–8",
    message: "Isaiah's prophetic vision looks to the mountain of the Lord, where God prepares His feast for His people and swallows up death in victory.",
    music: "transforms that prophetic declaration into the title anthem of the album—a celebration of God's accomplished victory.",
  },
  {
    title: "The Tenth Jubilee",
    scripture: "Daniel 9:24–27; Daniel 12:11–13",
    message: "Daniel's prophetic timeline points toward the fulfillment of God's redemptive purposes—the finishing of transgression, the dealing with sin, and the arrival of what the prophets anticipated.",
    music: "gives musical expression to that prophetic expectation and fulfillment.",
  },
  {
    title: "House Not Made With Hands",
    scripture: "Isaiah 66:1–3",
    message: "God declares that heaven is His throne and earth His footstool, challenging the idea that His ultimate dwelling could be contained within a structure built by human hands.",
    music: "carries that temple theme into song, pointing beyond the physical structure to God's greater dwelling.",
  },
];
