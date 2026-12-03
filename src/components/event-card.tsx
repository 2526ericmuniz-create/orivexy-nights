"use client";

import Link from "next/link";
import { Cover } from "./cover";
import { AgeBadge, DemoBadge } from "./ui";
import { EventFavoriteButton } from "./interactive";
import { cn, fmtEventDate, fmtTime } from "@/lib/utils";
import { routes } from "@/config/site";
import { groupByNight, liveLabel } from "@/domain/night";
import type { Club, EventItem } from "@/domain/types";

function LivePill({ e, now }: { e: EventItem; now?: Date }) {
  const live = now ? liveLabel(e, now) : null;
  if (!live) return null;
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", live.live ? "bg-tropical text-tropical-ink" : "bg-white text-text")}>
      {live.live && <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-tropical-ink align-middle" />}
      {live.text}
    </span>
  );
}

/** Tarjeta de evento: foto arriba y texto debajo. */
export function EventCard({ e, now, size = "md" }: { e: EventItem; now?: Date; size?: "md" | "lg" }) {
  return (
    <article className="group relative">
      <Link href={routes.event(e.slug)} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <Cover photo={e.photo} hue={e.hue} alt="" className={cn("rounded-2xl", size === "lg" ? "aspect-[4/5]" : "aspect-[3/2]")}>
          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5 pr-14">
            <AgeBadge age={e.min_age} />
            {e.is_demo && <DemoBadge />}
            <LivePill e={e} now={now} />
          </div>
        </Cover>
        <div className="mt-3 px-0.5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-accent">
            {fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}
          </p>
          <h3 className={cn("mt-1 font-display transition-colors group-hover:text-accent", size === "lg" ? "text-3xl" : "text-[22px]")}>{e.title}</h3>
          <p className="mt-1 text-sm text-muted">
            {e.clubData.name} · {e.clubData.district} · {e.categoryData.name}
          </p>
        </div>
      </Link>
      <div className="absolute right-3 top-3">
        <EventFavoriteButton slug={e.slug} kind="saved" compact />
      </div>
    </article>
  );
}

/** Fila de agenda: hora · foto · título y local · estilo · edad · guardar. */
export function AgendaRow({ e, now }: { e: EventItem; now?: Date }) {
  return (
    <li className="group relative grid grid-cols-[52px_76px_1fr_auto] items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface sm:grid-cols-[60px_112px_1fr_140px_52px_auto] sm:gap-5">
      <span className="font-mono text-sm font-medium tabular-nums text-text">{fmtTime(e.starts_at)}</span>
      <Link href={routes.event(e.slug)} tabIndex={-1} aria-hidden>
        <Cover photo={e.photo} hue={e.hue} className="aspect-[3/2] w-full rounded-lg" />
      </Link>
      <div className="min-w-0">
        <Link href={routes.event(e.slug)} className="block truncate font-display text-lg transition-colors after:absolute after:inset-0 group-hover:text-accent sm:text-xl">
          {e.title}
        </Link>
        <p className="flex items-center gap-2 truncate text-sm text-muted">
          <span className="truncate">{e.clubData.name} · {e.clubData.district}</span>
          <LivePill e={e} now={now} />
        </p>
      </div>
      <span className="hidden text-sm text-muted sm:block">{e.categoryData.name}</span>
      <span className="hidden sm:block"><AgeBadge age={e.min_age} /></span>
      <span className="relative z-10"><EventFavoriteButton slug={e.slug} kind="saved" compact /></span>
    </li>
  );
}

/** Agenda agrupada por noche. */
export function Agenda({ events, now }: { events: EventItem[]; now?: Date }) {
  return (
    <div className="space-y-10">
      {groupByNight(events).map((g) => (
        <section key={g.ymd} aria-label={g.label}>
          <h3 className="mb-2 flex items-baseline justify-between border-b border-line pb-2">
            <span className="font-display text-2xl first-letter:uppercase">{g.label}</span>
            <span className="text-sm text-muted">{g.items.length} {g.items.length === 1 ? "evento" : "eventos"}</span>
          </h3>
          <ul>{g.items.map((e) => <AgendaRow key={e.slug} e={e} now={now} />)}</ul>
        </section>
      ))}
    </div>
  );
}

export function EventRow({ e, right }: { e: EventItem; right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-b border-line py-3">
      <Link href={routes.event(e.slug)} className="group flex min-w-0 flex-1 items-center gap-4">
        <Cover photo={e.photo} hue={e.hue} className="aspect-[3/2] w-24 shrink-0 rounded-lg" />
        <div className="min-w-0">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-accent">{fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}</p>
          <p className="truncate font-display text-lg group-hover:text-accent">{e.title}</p>
          <p className="truncate text-sm text-muted">{e.clubData.name} · {e.clubData.district}</p>
        </div>
      </Link>
      {right}
    </div>
  );
}

export function ClubCard({ c, upcoming }: { c: Club; upcoming?: number }) {
  return (
    <Link href={routes.club(c.slug)} className="group block">
      <Cover photo={c.photo} hue={c.hue} className="aspect-[4/3] rounded-2xl">
        <div className="absolute left-3 top-3 flex gap-1.5"><AgeBadge age={c.min_age} />{c.is_demo && <DemoBadge />}</div>
      </Cover>
      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <p className="truncate font-display text-xl group-hover:text-accent">{c.name}</p>
          <p className="truncate text-sm text-muted">{c.area} · {c.district}</p>
        </div>
        <p className="shrink-0 text-right text-[12px] leading-5 text-muted">
          <span className="font-semibold text-text">★ {c.rating.toFixed(1)}</span>
          {upcoming !== undefined && <><br />{upcoming} ev.</>}
        </p>
      </div>
    </Link>
  );
}

export function Rail({ children }: { children: React.ReactNode }) {
  return <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">{children}</div>;
}

export function RailItem({ children }: { children: React.ReactNode }) {
  return <div className="w-[78%] shrink-0 snap-start sm:w-[320px]">{children}</div>;
}
