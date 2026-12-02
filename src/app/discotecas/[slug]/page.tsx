import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLUBS, getClub } from "@/lib/data";
import { ClubView } from "@/views/club";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUBS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getClub((await params).slug);
  return c ? { title: `${c.name} · ${c.district}`, description: c.description.slice(0, 160) } : { title: "Discoteca" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getClub(slug)) notFound();
  return <ClubView slug={slug} />;
}
