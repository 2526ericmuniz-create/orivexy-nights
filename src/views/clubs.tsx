"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { allEvents, CLUBS } from "@/lib/data";
import { useNow } from "@/lib/store";
import { ClubCard } from "@/components/event-card";
import { EmptyState, PageTitle } from "@/components/ui";
import { cn, DISTRICTS } from "@/lib/utils";

export function ClubsView() {
  const zona = useSearchParams().get("zona");
  const now = useNow();
  const events = now ? allEvents(now) : null;
  const clubs = CLUBS.filter((c) => !zona || c.district === zona);
  const districts = DISTRICTS.filter((d) => CLUBS.some((c) => c.district === d));
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <PageTitle title="Discotecas" subtitle="Clubs de Barcelona con eventos en ORIVEXY" />
      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <Link href="/discotecas/" className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium", !zona ? "bg-text text-bg" : "border border-line text-muted hover:text-text")}>Todas</Link>
        {districts.map((d) => (
          <Link key={d} href={`/discotecas/?zona=${encodeURIComponent(d)}`} className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium", zona === d ? "bg-text text-bg" : "border border-line text-muted hover:text-text")}>
            {d}
          </Link>
        ))}
      </div>
      {clubs.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clubs.map((c) => <ClubCard key={c.slug} c={c} upcoming={events?.filter((e) => e.club === c.slug).length} />)}
        </div>
      ) : (
        <EmptyState title="No hay discotecas en esta zona" />
      )}
    </div>
  );
}
