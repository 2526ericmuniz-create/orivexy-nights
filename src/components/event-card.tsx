"use client";

import Link from "next/link";
import { Cover } from "./cover";
import { AgeBadge, DemoBadge } from "./ui";
import { EventFavoriteButton } from "./interactive";
import { cn, fmtDate, fmtEventDate, fmtTime } from "@/lib/utils";
import type { Club, EventItem } from "@/lib/data";

/** "En curso", "Empieza en 2 h 15 min" o null si falta más de 12 h. */
export function liveLabel(e: EventItem, now: Date): { text: string; live: boolean } | null {
  const t = now.getTime();
  if (t >= e.starts_at.getTime() && t < e.ends_at.getTime()) return { text: "En curso", live: true };
  const diff = e.starts_at.getTime() - t;
  if (diff <= 0 || diff > 12 * 3600_000) return null;
  const h = Math.floor(diff / 3600_000);
  const m = Math.floor((diff % 3600_000) / 60_000);
  return { text: `En ${h ? `${h} h ` : ""}${m} min`, live: false };
}

/** Tarjeta de evento: foto arriba, texto debajo sobre fondo plano. */
export function EventCard({ e, now, size = "md" }: { e: EventItem; now?: Date; size?: "md" | "lg"; priority?: boolean }) {
  const live = now ? liveLabel(e, now) : null;
  return (
    <article className="group relative">
      <Link href={`/eventos/${e.slug}/`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <Cover photo={e.photo} hue={e.hue} alt="" className={cn("rounded-sm", size === "lg" ? "aspect-[4/5]" : "aspect-[3/2]")}>
          <div className="absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5 pr-14">
            <AgeBadge age={e.min_age} />
            <DemoBadge />
            {live && (
              <span className={cn("rounded-sm px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider", live.live ? "bg-accent text-black" : "bg-white text-black")}>
                {live.text}
              </span>
            )}
          </div>
        </Cover>
        <div className="mt-3">
          <p className="font-mono text-[11.5px] uppercase tracking-wider text-accent">
            {fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}
          </p>
          <h3 className={cn("mt-1 font-display transition-colors group-hover:text-accent", size === "lg" ? "text-4xl" : "text-[26px]")}>{e.title}</h3>
          <p className="mt-1.5 text-sm text-muted">
            {e.clubData.name} — {e.clubData.district} · {e.categoryData.name}
          </p>
        </div>
      </Link>
      <div className="absolute right-2.5 top-2.5">
        <EventFavoriteButton slug={e.slug} kind="saved" compact />
      </div>
    </article>
  );
}

/** Fila de agenda (estilo listado): hora · foto · título y local · estilo · edad · guardar. */
export function AgendaRow({ e, now }: { e: EventItem; now?: Date }) {
  const live = now ? liveLabel(e, now) : null;
  return (
    <li className="group relative grid grid-cols-[56px_76px_1fr_auto] items-center gap-3 border-b border-line py-3 sm:grid-cols-[64px_120px_1fr_140px_48px_auto] sm:gap-5">
      <span className="font-mono text-sm tabular-nums text-muted">{fmtTime(e.starts_at)}</span>
      <Link href={`/eventos/${e.slug}/`} tabIndex={-1} aria-hidden>
        <Cover photo={e.photo} hue={e.hue} className="aspect-[3/2] w-full rounded-sm" />
      </Link>
      <div className="min-w-0">
        <Link href={`/eventos/${e.slug}/`} className="block truncate font-display text-xl transition-colors after:absolute after:inset-0 group-hover:text-accent sm:text-2xl">
          {e.title}
        </Link>
        <p className="truncate text-sm text-muted">
          {e.clubData.name} — {e.clubData.district}
          {live && <span className="ml-2 font-mono text-[11px] uppercase text-accent">{live.text}</span>}
        </p>
      </div>
      <span className="hidden font-mono text-xs uppercase tracking-wider text-muted sm:block">{e.categoryData.name}</span>
      <span className="hidden sm:block"><AgeBadge age={e.min_age} /></span>
      <span className="relative z-10"><EventFavoriteButton slug={e.slug} kind="saved" compact /></span>
    </li>
  );
}

/** Agenda agrupada por día. */
export function Agenda({ events, now }: { events: EventItem[]; now?: Date }) {
  const groups: { key: string; label: string; items: EventItem[] }[] = [];
  for (const e of events) {
    const key = fmtDate(new Date(e.starts_at.getTime() - 6 * 3600_000), { year: "numeric", month: "2-digit", day: "2-digit" });
    let g = groups.find((x) => x.key === key);
    if (!g) {
      g = { key, label: fmtDate(e.starts_at, { weekday: "long", day: "numeric", month: "long" }), items: [] };
      groups.push(g);
    }
    g.items.push(e);
  }
  return (
    <div className="space-y-10">
      {groups.map((g) => (
        <section key={g.key} aria-label={g.label}>
          <h3 className="flex items-baseline justify-between border-b-2 border-text pb-2">
            <span className="font-display text-2xl first-letter:uppercase sm:text-3xl">{g.label}</span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted">{g.items.length} {g.items.length === 1 ? "evento" : "eventos"}</span>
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
      <Link href={`/eventos/${e.slug}/`} className="group flex min-w-0 flex-1 items-center gap-4">
        <Cover photo={e.photo} hue={e.hue} className="aspect-[3/2] w-24 shrink-0 rounded-sm" />
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}</p>
          <p className="truncate font-display text-xl group-hover:text-accent">{e.title}</p>
          <p className="truncate text-sm text-muted">{e.clubData.name} — {e.clubData.district}</p>
        </div>
      </Link>
      {right}
    </div>
  );
}

export function ClubCard({ c, upcoming }: { c: Club; upcoming?: number }) {
  return (
    <Link href={`/discotecas/${c.slug}/`} className="group block">
      <Cover photo={c.photo} hue={c.hue} className="aspect-[4/3] rounded-sm">
        <div className="absolute left-2.5 top-2.5 flex gap-1.5"><AgeBadge age={c.min_age} /><DemoBadge /></div>
      </Cover>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-2xl group-hover:text-accent">{c.name}</p>
          <p className="truncate text-sm text-muted">{c.area} — {c.district}</p>
        </div>
        <p className="shrink-0 text-right font-mono text-[11px] uppercase leading-5 tracking-wider text-muted">
          ★ {c.rating.toFixed(1)}
          {upcoming !== undefined && <><br />{upcoming} ev.</>}
        </p>
      </div>
    </Link>
  );
}

export function Rail({ children }: { children: React.ReactNode }) {
  return <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">{children}</div>;
}

export function RailItem({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return <div className={cn("shrink-0 snap-start", wide ? "w-[85%] sm:w-[440px]" : "w-[78%] sm:w-[320px]")}>{children}</div>;
}

export function CardSkeleton({ n = 3 }: { n?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: n }).map((_, i) => <div key={i} className="aspect-[3/2] animate-pulse bg-surface-2" />)}
    </div>
  );
}
