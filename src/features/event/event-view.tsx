"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Cover } from "@/components/cover";
import { AgeBadge, Badge, ButtonLink, DemoBadge, Eyebrow } from "@/components/ui";
import { CalendarButton, EventFavoriteButton, ShareButton } from "@/components/interactive";
import { EventCard } from "@/components/event-card";
import { MiniMap } from "@/components/map-loader";
import { PageShell } from "@/components/section";
import { fmtDate, fmtTime } from "@/lib/utils";
import { routes } from "@/config/site";
import { useEvent, useNow, useUpcomingEvents } from "@/data/hooks";
import { addHistory } from "@/user";
import { ageLabel } from "@/domain/age";
import type { Availability } from "@/domain/types";

const AVAILABILITY: Record<Availability, [string, "ok" | "warn" | "danger" | "default"]> = {
  available: ["Disponibles", "ok"],
  few_left: ["Últimas entradas", "warn"],
  sold_out: ["Agotadas", "danger"],
  unknown: ["Sin confirmar", "default"],
};

function Row({ k, v, accent }: { k: string; v: React.ReactNode; accent?: boolean }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-4 border-b border-line py-3 text-[15px]">
      <dt className="text-sm text-muted">{k}</dt>
      <dd className={accent ? "font-semibold text-accent" : "font-medium"}>{v}</dd>
    </div>
  );
}

export function EventView({ slug }: { slug: string }) {
  const now = useNow();
  const e = useEvent(slug, now);
  const upcoming = useUpcomingEvents(now);
  useEffect(() => addHistory(slug), [slug]);
  if (!e) return null;
  const club = e.clubData;
  const more = upcoming.filter((x) => x.club === club.slug && x.slug !== slug).slice(0, 3);
  const [avail, tone] = AVAILABILITY[e.ticket.availability];

  return (
    <PageShell className="pt-8 sm:pt-12">
      <article>
        <nav className="mb-6 text-sm text-muted">
          <Link href={routes.agenda()} className="hover:text-accent">Agenda</Link> <span className="text-faint">/</span>{" "}
          <Link href={routes.club(club.slug)} className="hover:text-accent">{club.name}</Link>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Cover photo={e.photo} hue={e.hue} priority alt="Foto ilustrativa de ambiente" className="aspect-[4/3] rounded-3xl">
              <div className="absolute left-4 top-4 flex gap-1.5"><AgeBadge age={e.min_age} />{e.is_demo && <DemoBadge />}</div>
            </Cover>
            <p className="mt-2 text-xs text-faint">Foto ilustrativa (CC0) · no corresponde a este evento</p>
          </div>

          <div>
            <Eyebrow className="text-[13px]">{fmtDate(e.starts_at, { weekday: "long", day: "numeric", month: "long" })} · {fmtTime(e.starts_at)}</Eyebrow>
            <h1 className="mt-2 font-display text-5xl font-extrabold sm:text-6xl">{e.title}</h1>
            <p className="mt-3 text-lg">
              <Link href={routes.club(club.slug)} className="font-semibold text-accent hover:underline">{club.name}</Link>
              <span className="text-muted"> · {club.area}, {club.district}</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <EventFavoriteButton slug={slug} kind="saved" />
              <EventFavoriteButton slug={slug} kind="favorite" />
              <CalendarButton title={`${e.title} · ${club.name}`} start={e.starts_at} end={e.ends_at} location={club.address} description={e.description} slug={slug} />
              <ShareButton title={e.title} text={`${e.title} en ${club.name}`} />
            </div>

            <dl className="mt-8 border-t border-line">
              <Row k="Horario" v={`${fmtTime(e.starts_at)} – ${fmtTime(e.ends_at)}`} />
              <Row k="Edad mínima" v={`${ageLabel(e.min_age)} años`} accent />
              <Row k="Estilo" v={e.categoryData.name} />
              <Row k="Line-up" v={e.lineup.join(" · ")} />
              <Row k="Dirección" v={club.address} />
            </dl>

            <div className="mt-8 rounded-3xl border border-line bg-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-muted">Entradas · {e.ticket.provider}</p>
                  <p className="mt-1 font-display text-4xl font-extrabold">
                    {e.ticket.price_verified && e.ticket.price_min != null ? `${e.ticket.price_min}–${e.ticket.price_max} €` : <span className="text-2xl text-muted">Precio no confirmado</span>}
                  </p>
                </div>
                <Badge tone={tone}>{avail}</Badge>
              </div>
              <ButtonLink href={e.ticket.url} external size="lg" className="mt-5 w-full">
                Web de entradas <ExternalLink className="h-4 w-4" />
              </ButtonLink>
              <p className="mt-3 text-xs text-faint">La compra se hace en la web del proveedor; aquí no se gestionan pagos. Enlace y precio de demostración.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <section>
            <h2 className="font-display text-3xl">El evento</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text/85">{e.description}</p>
            <h3 className="mt-8 text-sm font-semibold text-muted">Acceso</h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{club.access}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl">Cómo llegar</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-line"><MiniMap lat={club.lat} lng={club.lng} label={club.name} /></div>
            <Link href={routes.map()} className="mt-3 inline-block text-sm font-semibold text-accent hover:underline">Ver todos los clubs en el mapa →</Link>
          </section>
        </div>

        {more.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-6 font-display text-3xl">Más en {club.name}</h2>
            <div className="grid gap-x-5 gap-y-10 sm:grid-cols-3">{more.map((m) => <EventCard key={m.slug} e={m} now={now} />)}</div>
          </section>
        )}
      </article>
    </PageShell>
  );
}
