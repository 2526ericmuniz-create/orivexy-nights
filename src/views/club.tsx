"use client";

import Link from "next/link";
import { allEvents, getClub } from "@/lib/data";
import { useNow } from "@/lib/store";
import { Cover } from "@/components/cover";
import { AgeBadge, DemoBadge, EmptyState } from "@/components/ui";
import { ClubFavoriteButton, ShareButton } from "@/components/interactive";
import { Agenda } from "@/components/event-card";
import { MiniMap } from "@/components/map-loader";

export function ClubView({ slug }: { slug: string }) {
  const c = getClub(slug)!;
  const now = useNow();
  const events = allEvents(now).filter((e) => e.club === slug);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
      <nav className="mb-6 font-mono text-[11px] uppercase tracking-wider text-muted">
        <Link href="/#discotecas" className="hover:text-text">Discotecas</Link> / {c.name}
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="order-2 lg:order-1">
          <div className="flex gap-1.5"><AgeBadge age={c.min_age} /><DemoBadge /></div>
          <h1 className="mt-3 font-display text-7xl sm:text-8xl">{c.name}</h1>
          <p className="mt-2 font-mono text-[12px] uppercase tracking-wider text-muted">{c.area} — {c.district} · ★ {c.rating.toFixed(1)} · {events.length} eventos</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-text/85">{c.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ClubFavoriteButton slug={c.slug} />
            <ShareButton title={c.name} />
          </div>
          <dl className="mt-8 border-t border-line text-sm">
            {[
              ["Dirección", c.address],
              ["Edad", `+${c.min_age} años`],
              ["Acceso", c.access],
              ["Web", <a key="w" href={c.website} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-4 hover:text-accent">example.com (demo)</a>],
              ["Contacto", <a key="m" href={`mailto:${c.email}`} className="underline underline-offset-4 hover:text-accent">{c.email}</a>],
            ].map(([k, v]) => (
              <div key={k as string} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{k}</dt>
                <dd className="leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="order-1 lg:order-2">
          <Cover photo={c.photo} hue={c.hue} priority alt="Foto ilustrativa de ambiente" className="aspect-[4/3] rounded-sm" />
          <p className="mt-2 font-mono text-[10.5px] uppercase tracking-wider text-faint">Foto ilustrativa (CC0) · no es este local</p>
          <div className="mt-6 overflow-hidden rounded-sm border border-line"><MiniMap lat={c.lat} lng={c.lng} label={c.name} /></div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="mb-6 border-t-2 border-text pt-3 font-display text-5xl">Próximas fechas</h2>
        {events.length ? <Agenda events={events} now={now} /> : <EmptyState title="Sin fechas próximas" />}
      </section>

      <section className="mt-20">
        <h2 className="mb-2 border-t-2 border-text pt-3 font-display text-5xl">Opiniones</h2>
        <p className="mb-6 font-mono text-[11px] uppercase tracking-wider text-muted">Opiniones de demostración</p>
        <ul className="grid gap-x-10 sm:grid-cols-3">
          {c.reviews.map((r) => (
            <li key={r.name} className="border-t border-line py-5">
              <p className="font-mono text-sm text-accent">{"★".repeat(r.rating)}<span className="text-faint">{"★".repeat(5 - r.rating)}</span></p>
              <p className="mt-2 leading-relaxed">“{r.text}”</p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">{r.name}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
