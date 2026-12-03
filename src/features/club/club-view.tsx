"use client";

import Link from "next/link";
import { Cover } from "@/components/cover";
import { AgeBadge, DemoBadge, EmptyState } from "@/components/ui";
import { ClubFavoriteButton, ShareButton } from "@/components/interactive";
import { Agenda } from "@/components/event-card";
import { MiniMap } from "@/components/map-loader";
import { PageShell } from "@/components/section";
import { routes } from "@/config/site";
import { useClub, useNow, useUpcomingEvents } from "@/data/hooks";
import { ageLabel } from "@/domain/age";

export function ClubView({ slug }: { slug: string }) {
  const c = useClub(slug);
  const now = useNow();
  const events = useUpcomingEvents(now).filter((e) => e.club === slug);
  if (!c) return null;

  return (
    <PageShell className="pt-8 sm:pt-12">
      <nav className="mb-6 text-sm text-muted">
        <Link href={routes.clubs()} className="hover:text-accent">Discotecas</Link> <span className="text-faint">/</span> {c.name}
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="order-2 lg:order-1">
          <div className="flex gap-1.5"><AgeBadge age={c.min_age} />{c.is_demo && <DemoBadge className="border-line-strong bg-surface text-muted" />}</div>
          <h1 className="mt-3 font-display text-6xl font-extrabold sm:text-7xl">{c.name}</h1>
          <p className="mt-2 text-[15px] text-muted">{c.area} · {c.district} · <span className="font-semibold text-text">★ {c.rating.toFixed(1)}</span> · {events.length} eventos</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-text/85">{c.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ClubFavoriteButton slug={c.slug} />
            <ShareButton title={c.name} />
          </div>
          <dl className="mt-8 border-t border-line text-[15px]">
            {[
              ["Dirección", c.address],
              ["Edad", `${ageLabel(c.min_age)} años`],
              ["Acceso", c.access],
              ["Web", <a key="w" href={c.website} target="_blank" rel="noopener noreferrer nofollow" className="font-medium text-accent hover:underline">example.com (demo)</a>],
              ["Contacto", <a key="m" href={`mailto:${c.email}`} className="font-medium text-accent hover:underline">{c.email}</a>],
            ].map(([k, v]) => (
              <div key={k as string} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-3">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="order-1 lg:order-2">
          <Cover photo={c.photo} hue={c.hue} priority alt="Foto ilustrativa de ambiente" className="aspect-[4/3] rounded-3xl" />
          <p className="mt-2 text-xs text-faint">Foto ilustrativa (CC0) · no es este local</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-line"><MiniMap lat={c.lat} lng={c.lng} label={c.name} /></div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="mb-6 font-display text-4xl">Próximas fechas</h2>
        {events.length ? <Agenda events={events} now={now} /> : <EmptyState title="Sin fechas próximas" />}
      </section>

      <section className="mt-20">
        <h2 className="font-display text-4xl">Opiniones</h2>
        <p className="mb-6 mt-1 text-sm text-muted">Opiniones de demostración</p>
        <ul className="grid gap-4 sm:grid-cols-3">
          {c.reviews.map((r) => (
            <li key={r.name} className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-[15px] tracking-wider text-tropical">{"★".repeat(r.rating)}<span className="text-line-strong">{"★".repeat(5 - r.rating)}</span></p>
              <p className="mt-2 leading-relaxed">“{r.text}”</p>
              <p className="mt-3 text-sm text-muted">{r.name}</p>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
