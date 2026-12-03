import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog } from "@/data";
import { ageLabel } from "@/domain/age";
import { EventView } from "@/features/event/event-view";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.eventSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = catalog.eventSummary((await params).slug);
  if (!s) return { title: "Evento" };
  return { title: `${s.title} · ${s.clubName}`, description: `${s.title} en ${s.clubName} (${s.district}). ${ageLabel(s.min_age)}.` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!catalog.eventSummary(slug)) notFound();
  return <EventView slug={slug} />;
}
