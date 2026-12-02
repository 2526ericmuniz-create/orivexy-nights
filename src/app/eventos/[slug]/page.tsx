import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EVENT_TEMPLATES, getClub, getTemplate } from "@/lib/data";
import { EventView } from "@/views/event";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return EVENT_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTemplate((await params).slug);
  if (!t) return { title: "Evento" };
  const club = getClub(t.club)!;
  return { title: `${t.title} · ${club.name}`, description: `${t.title} en ${club.name} (${club.district}). +${t.min_age}.` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getTemplate(slug)) notFound();
  return <EventView slug={slug} />;
}
