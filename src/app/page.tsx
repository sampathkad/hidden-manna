import { HomeHero } from "@/components/home-hero";
import { ReleaseStatus } from "@/components/release-status";
import { FeaturedAudio } from "@/components/featured-audio";
import { AlbumStory } from "@/components/album-story";
import { ScriptureToSound } from "@/components/scripture-to-sound";
import { AlbumJourney } from "@/components/album-journey";
import { WilliamBell } from "@/components/william-bell";
import { EmailSignup } from "@/components/email-signup";
import { ListenSection } from "@/components/listen-section";
import albumArtwork from "../../public/images/on-this-mountain-cover.jpg";

export default function Home() {
  return <div className="w-full"><HomeHero artwork={{ src: albumArtwork, alt: "On This Mountain album cover: a mountain and golden city illuminated by radiant light, framed in gold." }} /><ReleaseStatus /><FeaturedAudio /><AlbumStory /><ScriptureToSound /><AlbumJourney /><WilliamBell /><EmailSignup /><ListenSection /></div>;
}
