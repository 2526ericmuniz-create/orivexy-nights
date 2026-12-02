"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { allEvents, CATEGORIES, CLUBS, getTemplate, type EventItem } from "@/lib/data";
import { useLocalData, useNow } from "@/lib/store";
import { CardSkeleton, ClubCard, EventCard, Rail, RailItem } from "@/components/event-card";
import { Cover } from "@/components/cover";
import { AgeBadge, ButtonLink, DemoBadge, SectionHeader } from "@/components/ui";
import { EventFavoriteButton } from "@/components/interactive";
import { fmtEventDate, fmtTime } from "@/lib/utils";

function weekendOf(events: EventItem[], now: Date) {
  const limit = now.getTime() + 7 * 86400_000;
  const firstFri = events.filter((e) => e.weekday === 5 || e.weekday === 6).filter((e) => e.starts_at.getTime() < limit);
  return firstFri.slice(0, 12);
}

export function HomeView() {
  const now = useNow();
  const local = useLocalData();
  if (!now) return <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6"><div className="aspect-[4/5] animate-pulse rounded-[2rem] bg-surface-2 sm:aspect-[21/9]" /><div className="mt-10"><CardSkeleton /></div></div>;

  const events = allEvents(now);
  const featured = events.filter((e) => e.featured);
  const popular = [...events].sort((a, b) => b.interest - a.interest).slice(0, 10);
  const weekend = weekendOf(events, now);
  const hero = featured[0] ?? popular[0];

  // Recomendaciones locales: estilos y discotecas de lo que has guardado o visto en este navegador
  const liked = [...local.favEvents, ...local.savedEvents, ...local.history].map(getTemplate).filter(Boolean);
  const cats = new Set(liked.map((t) => t!.category));
  const clubs = new Set([...liked.map((t) => t!.club), ...local.favClubs]);
  const already = new Set([...local.favEvents, ...local.savedEvents]);
  const recs = liked.length
    ? events.filter((e) => !already.has(e.slug) && (cats.has(e.category) || clubs.has(e.club))).slice(0, 10)
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {hero && (
        <section className="relative mt-4 sm:mt-6">
          <div className="pointer-events-none absolute -inset-x-20 -top-20 h-80 animate-glow bg-[radial-gradient(50%_60%_at_50%_0%,rgb(255_61_129/0.22),transparent)]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-line">
            <Cover hue={hero.hue} seed={hero.slug} priority className="aspect-[4/5] sm:aspect-[21/9]">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 sm:bg-gradient-to-r sm:from-black/90 sm:via-black/40 sm:to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:inset-y-0 sm:right-auto sm:max-w-xl sm:justify-end sm:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Destacado</span>
                  <AgeBadge age={hero.min_age} />
                  <DemoBadge />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/70">{fmtEventDate(hero.starts_at)} · {fmtTime(hero.starts_at)}</p>
                  <h1 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl">{hero.title}</h1>
                  <p className="mt-3 flex items-center gap-1.5 text-white/75"><MapPin className="h-4 w-4" /> {hero.clubData.name} · {hero.clubData.district}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ButtonLink href={`/eventos/${hero.slug}/`} size="lg">Ver evento <ArrowRight className="h-4 w-4" /></ButtonLink>
                  <EventFavoriteButton slug={hero.slug} kind="saved" className="h-12 border-white/25 bg-black/30 backdrop-blur-md" />
                </div>
              </div>
            </Cover>
          </div>
        </section>
      )}

      <nav aria-label="Categorías" className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
        <Link href="/explorar/?cuando=hoy" className="shrink-0 rounded-full bg-text px-4 py-2 text-sm font-semibold text-bg">Esta noche</Link>
        <Link href="/explorar/?cuando=finde" className="shrink-0 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-text/90 hover:bg-white/5">Este finde</Link>
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/explorar/?cat=${c.slug}`} className="shrink-0 rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-line-strong hover:text-text">
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: `hsl(${c.hue} 90% 60%)` }} />
            {c.name}
          </Link>
        ))}
      </nav>

      {recs.length > 0 && (
        <section className="mt-12">
          <SectionHeader title="Recomendado para ti" subtitle="Según lo que has guardado y visto en este dispositivo" />
          <Rail>{recs.map((e) => <RailItem key={e.slug}><EventCard e={e} /></RailItem>)}</Rail>
        </section>
      )}

      <section className="mt-12">
        <SectionHeader title="Populares esta semana" subtitle="Los eventos que más interés están generando" href="/explorar/?orden=popular" />
        <Rail>{popular.map((e, i) => <RailItem key={e.slug} wide={i === 0}><EventCard e={e} /></RailItem>)}</Rail>
      </section>

      {featured.length > 1 && (
        <section className="mt-12">
          <SectionHeader title="Destacados" subtitle="Seleccionados por el equipo de ORIVEXY" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.slice(1, 7).map((e) => <EventCard key={e.slug} e={e} />)}
          </div>
        </section>
      )}

      <section className="mt-12">
        <SectionHeader title="Este fin de semana" href="/explorar/?cuando=finde" />
        <Rail>{weekend.map((e) => <RailItem key={e.slug}><EventCard e={e} /></RailItem>)}</Rail>
      </section>

      <section className="mt-12">
        <SectionHeader title="Discotecas" subtitle="Clubs de Barcelona en ORIVEXY" href="/discotecas/" />
        <Rail>
          {CLUBS.map((c) => (
            <RailItem key={c.slug}><ClubCard c={c} upcoming={events.filter((e) => e.club === c.slug).length} /></RailItem>
          ))}
        </Rail>
      </section>
    </div>
  );
}
