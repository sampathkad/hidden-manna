import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getScriptureStudies, getScriptureStudy } from "@/lib/music";
import { ScriptureStudy } from "@/components/scripture-study";

type Props = { params: Promise<{ songSlug: string }> };
export function generateStaticParams() {
  return getScriptureStudies().map(({ song }) => ({ songSlug: song.slug }));
}
async function resolveStudy(params: Props["params"]) {
  const { songSlug } = await params;
  const entry = getScriptureStudy(songSlug);
  if (!entry) notFound();
  return entry;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { song } = await resolveStudy(params);
  return { title: { absolute: `${song.title} — Lyrics & Scripture | Hidden Manna Music` }, description: song.scriptureContext.message };
}
export default async function StudyPage({ params }: Props) {
  const entry = await resolveStudy(params);
  return <ScriptureStudy {...entry} />;
}
