"use client";

import Link from "next/link";
import { Flame, MapPin } from "lucide-react";
import { Cover, ClubLogo } from "./cover";
import { AgeBadge, DemoBadge } from "./ui";
import { EventFavoriteButton } from "./interactive";
import { cn, fmtEventDate, fmtTime } from "@/lib/utils";
import type { Club, EventItem } from "@/lib/data";

export function EventCard({ e, size = "md", priority }: { e: EventItem; size?: "md" | "lg"; priority?: boolean }) {
  const hot = e.interest >= 70;
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-line bg-surface transition duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgb(255_61_129/0.35)]">
      <Link href={`/eventos/${e.slug}/`} className="block">
        <Cover hue={e.hue} seed={e.slug} alt={e.title} priority={priority} className={size === "lg" ? "aspect-[4/5] sm:aspect-[16/10]" : "aspect-[4/3]"}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          <div className="absolute left-3 top-3 flex items-center gap-1.5">
            <AgeBadge age={e.min_age} />
            <DemoBadge />
            {hot && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/90 px-2 py-0.5 text-[11px] font-bold text-white">
                <Flame className="h-3 w-3" /> Popular
              </span>
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">
              {fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}
            </p>
            <h3 className={cn("mt-1.5 font-display font-semibold leading-tight tracking-tight text-white", size === "lg" ? "text-2xl sm:text-3xl" : "text-lg")}>{e.title}</h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/70">
              <MapPin className="h-3.5 w-3.5" /> {e.clubData.name} · {e.clubData.district}
            </p>
          </div>
          <span className="pointer-events-none absolute bottom-4 right-4 hidden rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-md sm:inline">
            {e.categoryData.name}
          </span>
        </Cover>
      </Link>
      <div className="absolute right-3 top-3">
        <EventFavoriteButton slug={e.slug} kind="saved" compact />
      </div>
    </div>
  );
}

export function EventRow({ e, right }: { e: EventItem; right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-3 transition hover:border-line-strong">
      <Link href={`/eventos/${e.slug}/`} className="flex min-w-0 flex-1 items-center gap-4">
        <Cover hue={e.hue} seed={e.slug} className="h-16 w-16 shrink-0 rounded-xl sm:h-20 sm:w-20" />
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}
          </p>
          <p className="truncate font-semibold">{e.title}</p>
          <p className="truncate text-sm text-muted">{e.clubData.name} · {e.clubData.district}</p>
          <div className="mt-1 flex gap-1.5"><AgeBadge age={e.min_age} /><DemoBadge /></div>
        </div>
      </Link>
      {right}
    </div>
  );
}

export function ClubCard({ c, upcoming }: { c: Club; upcoming?: number }) {
  return (
    <Link href={`/discotecas/${c.slug}/`} className="group block overflow-hidden rounded-3xl border border-line bg-surface transition duration-500 hover:-translate-y-1 hover:border-line-strong">
      <Cover hue={c.hue} seed={c.slug} className="aspect-[16/9]">
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5"><AgeBadge age={c.min_age} /><DemoBadge /></div>
      </Cover>
      <div className="-mt-8 flex items-end gap-3 px-4 pb-4">
        <ClubLogo name={c.name} hue={c.hue} size={52} className="relative shadow-xl" />
        <div className="min-w-0 pb-0.5">
          <p className="truncate font-display font-semibold">{c.name}</p>
          <p className="truncate text-xs text-muted">
            {c.district}
            {upcoming !== undefined ? ` · ${upcoming} ${upcoming === 1 ? "evento" : "eventos"}` : ""} · ★ {c.rating.toFixed(1)}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function Rail({ children }: { children: React.ReactNode }) {
  return <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">{children}</div>;
}

export function RailItem({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return <div className={cn("shrink-0 snap-start", wide ? "w-[85%] sm:w-[440px]" : "w-[72%] sm:w-[300px]")}>{children}</div>;
}

/** Esqueleto mientras se calculan las fechas en el navegador. */
export function CardSkeleton({ n = 3 }: { n?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="aspect-[4/3] animate-pulse rounded-3xl bg-surface-2" />
      ))}
    </div>
  );
}
