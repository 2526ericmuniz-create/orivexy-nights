import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog } from "@/data";
import { ClubView } from "@/features/club/club-view";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.clubSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = catalog.club((await params).slug);
  return c ? { title: `${c.name} · ${c.district}`, description: c.description.slice(0, 160) } : { title: "Discoteca" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!catalog.club(slug)) notFound();
  return <ClubView slug={slug} />;
}
