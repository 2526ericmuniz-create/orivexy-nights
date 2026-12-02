"use client";

import { AtSign, Globe, Info, Mail, MapPin, Star } from "lucide-react";
import { allEvents, getClub } from "@/lib/data";
import { useNow } from "@/lib/store";
import { Cover, ClubLogo } from "@/components/cover";
import { AgeBadge, Avatar, DemoBadge, EmptyState, SectionHeader } from "@/components/ui";
import { ClubFavoriteButton, ShareButton } from "@/components/interactive";
import { CardSkeleton, EventCard } from "@/components/event-card";
import { MiniMap } from "@/components/map-loader";

export function ClubView({ slug }: { slug: string }) {
  const c = getClub(slug)!;
  const now = useNow();
  const events = now ? allEvents(now).filter((e) => e.club === slug) : null;

  return (
    <div>
      <Cover hue={c.hue} seed={c.slug} pattern={c.categories[0]} alt={c.name} priority className="h-[38vh] min-h-[260px] w-full">
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
      </Cover>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="-mt-16 flex flex-wrap items-end gap-5">
          <ClubLogo name={c.name} hue={c.hue} size={112} className="relative rounded-[1.75rem] border-4 border-bg shadow-2xl" />
          <div className="min-w-0 flex-1 pb-1">
            <div className="flex flex-wrap items-center gap-2"><AgeBadge age={c.min_age} className="text-xs" /><DemoBadge /></div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{c.name}</h1>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-muted">
              <MapPin className="h-4 w-4" /> {c.area} · {c.district}
              <span className="ml-2 inline-flex items-center gap-1 text-text"><Star className="h-4 w-4 fill-warn text-warn" /> {c.rating.toFixed(1)}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2 pb-1">
            <ClubFavoriteButton slug={c.slug} />
            <ShareButton title={c.name} />
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-12">
            <section>
              <SectionHeader title="Próximos eventos" subtitle={events ? `${events.length} ${events.length === 1 ? "evento" : "eventos"}` : undefined} />
              {!events ? (
                <CardSkeleton n={2} />
              ) : events.length ? (
                <div className="grid gap-4 sm:grid-cols-2">{events.map((e) => <EventCard key={e.slug} e={e} />)}</div>
              ) : (
                <EmptyState title="Sin eventos próximos" text="Guarda la discoteca en favoritos para no perderte nada." />
              )}
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold">Sobre {c.name}</h2>
              <p className="leading-relaxed text-text/85">{c.description}</p>
            </section>

            <section>
              <SectionHeader title="Opiniones" subtitle="Opiniones de demostración" />
              <ul className="space-y-3">
                {c.reviews.map((r) => (
                  <li key={r.name} className="rounded-2xl border border-line bg-surface p-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={r.name} size={34} />
                      <p className="flex-1 text-sm font-semibold">{r.name}</p>
                      <span className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-warn text-warn" : "text-faint"}`} />
                        ))}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-text/85">{r.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface">
              <MiniMap lat={c.lat} lng={c.lng} label={c.name} />
              <div className="space-y-3 p-5 text-sm">
                <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {c.address}</p>
                <a href={c.website} target="_blank" rel="noopener noreferrer nofollow" className="flex items-center gap-2 text-muted hover:text-text"><Globe className="h-4 w-4" /> Web oficial (demo)</a>
                <p className="flex items-center gap-2 text-muted"><AtSign className="h-4 w-4" /> @{c.instagram} (demo)</p>
                <a href={`mailto:${c.email}`} className="flex items-center gap-2 text-muted hover:text-text"><Mail className="h-4 w-4" /> {c.email}</a>
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-5">
              <h2 className="mb-2 flex items-center gap-2 font-semibold"><Info className="h-4 w-4 text-accent" /> Acceso y edad</h2>
              <p className="text-sm leading-relaxed text-muted">Edad mínima: <strong className="text-text">{c.min_age} años</strong>. {c.access}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
