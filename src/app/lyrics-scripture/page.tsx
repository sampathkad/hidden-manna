import type { Metadata } from "next";
import { getAlbum } from "@/lib/music";
import { ScriptureCollection } from "@/components/scripture-collection";

export const metadata: Metadata = {
  title: { absolute: "Lyrics & Scripture — Hidden Manna Music" },
  description: "Explore the biblical texts and messages that shape the music of Hidden Manna Music.",
};

export default function LyricsScripturePage() {
  const album = getAlbum("on-this-mountain");
  if (!album) throw new Error("The featured Scripture collection requires its approved album.");
  return <ScriptureCollection album={album} />;
}
