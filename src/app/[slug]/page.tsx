import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { navigation } from "@/lib/navigation";
import { PressExperience } from "@/components/press-experience";
import { ContactExperience } from "@/components/contact-experience";
import { StoreExperience } from "@/components/store-experience";

export const dynamicParams = false;

export function generateStaticParams() {
  return navigation.filter(({ href }) => href !== "/" && href !== "/music" && href !== "/lyrics-scripture" && href !== "/about").map(({ href }) => ({ slug: href.slice(1) }));
}

async function getPage(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const page = navigation.find(({ href }) => href === `/${slug}`);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await getPage(params);
  if (page.href === "/store") return {
    title: { absolute: "Store — Hidden Manna Music" },
    description: "Shop On This Mountain — The Soundtrack to Covenant Fulfillment from Hidden Manna Music, including the physical CD and direct digital music options.",
    robots: { index: true, follow: true },
  };
  if (page.href === "/contact") return {
    title: { absolute: "Contact — Hidden Manna Music" },
    description: "Contact Hidden Manna Music for music inquiries, media and interview requests, and speaking opportunities with William Bell.",
  };
  if (page.href === "/press") return {
    title: { absolute: "Press / EPK — Hidden Manna Music" },
    description: "Press and electronic press kit information for William Bell, Hidden Manna Music, and On This Mountain — The Soundtrack to Covenant Fulfillment.",
  };
  return { title: page.label };
}

export default async function PlaceholderPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = await getPage(params);
  if (page.href === "/store") return <StoreExperience />;
  if (page.href === "/contact") return <ContactExperience />;
  return page.href === "/press" ? <PressExperience /> : <PageShell title={page.label} />;
}
