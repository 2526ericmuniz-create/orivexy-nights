"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { allEvents, getTemplate, materialize, type TicketInfo } from "@/lib/data";
import { addHistory, useNow } from "@/lib/store";
import { Cover } from "@/components/cover";
import { AgeBadge, Badge, ButtonLink, DemoBadge } from "@/components/ui";
import { CalendarButton, EventFavoriteButton, ShareButton } from "@/components/interactive";
import { EventCard } from "@/components/event-card";
import { MiniMap } from "@/components/map-loader";
import { fmtDate, fmtTime } from "@/lib/utils";

const AVAILABILITY: Record<TicketInfo["availability"], [string, "ok" | "warn" | "danger" | "default"]> = {
  available: ["Disponibles", "ok"],
  few_left: ["Últimas entradas", "warn"],
  sold_out: ["Agotadas", "danger"],
  unknown: ["Sin confirmar", "default"],
};

function Row({ k, v, accent }: { k: string; v: React.ReactNode; accent?: boolean }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-3 text-sm">
      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{k}</dt>
      <dd className={accent ? "font-medium text-accent" : ""}>{v}</dd>
    </div>
  );
}

export function EventView({ slug }: { slug: string }) {
  const t = getTemplate(slug)!;
  const now = useNow();
  useEffect(() => addHistory(slug), [slug]);
  const e = materialize(t, now);
  const club = e.clubData;
  const more = allEvents(now).filter((x) => x.club === club.slug && x.slug !== slug).slice(0, 3);
  const [avail, tone] = AVAILABILITY[t.ticket.availability];

  return (
    <article className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
      <nav className="mb-6 font-mono text-[11px] uppercase tracking-wider text-muted">
        <Link href="/#agenda" className="hover:text-text">Agenda</Link> / <Link href={`/discotecas/${club.slug}/`} className="hover:text-text">{club.name}</Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Cover photo={t.photo} hue={t.hue} priority alt="Foto ilustrativa de ambiente" className="aspect-[4/3] rounded-sm">
            <div className="absolute left-3 top-3 flex gap-1.5"><AgeBadge age={t.min_age} /><DemoBadge /></div>
          </Cover>
          <p className="mt-2 font-mono text-[10.5px] uppercase tracking-wider text-faint">Foto ilustrativa (CC0) · no corresponde a este evento</p>
        </div>

        <div>
          <p className="font-mono text-[13px] uppercase tracking-wider text-accent">
            {fmtDate(e.starts_at, { weekday: "long", day: "numeric", month: "long" })} · {fmtTime(e.starts_at)}
          </p>
          <h1 className="mt-2 font-display text-6xl sm:text-7xl">{t.title}</h1>
          <p className="mt-3 text-lg">
            <Link href={`/discotecas/${club.slug}/`} className="underline decoration-line-strong underline-offset-4 hover:decoration-accent">{club.name}</Link>
            <span className="text-muted"> — {club.area}, {club.district}</span>
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <EventFavoriteButton slug={slug} kind="saved" />
            <EventFavoriteButton slug={slug} kind="favorite" />
            <CalendarButton title={`${t.title} · ${club.name}`} start={e.starts_at} end={e.ends_at} location={club.address} description={t.description} slug={slug} />
            <ShareButton title={t.title} text={`${t.title} en ${club.name}`} />
          </div>

          <dl className="mt-8 border-t border-line">
            <Row k="Horario" v={`${fmtTime(e.starts_at)} – ${fmtTime(e.ends_at)}`} />
            <Row k="Edad mínima" v={`+${t.min_age} años`} accent />
            <Row k="Estilo" v={e.categoryData.name} />
            <Row k="Line-up" v={t.lineup.join(" · ")} />
            <Row k="Dirección" v={club.address} />
          </dl>

          <div className="mt-8 border border-line-strong p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Entradas · {t.ticket.provider}</p>
                <p className="mt-1 font-display text-4xl">
                  {t.ticket.price_verified && t.ticket.price_min != null ? `${t.ticket.price_min}–${t.ticket.price_max} €` : <span className="text-2xl text-muted">Precio no confirmado</span>}
                </p>
              </div>
              <Badge tone={tone}>{avail}</Badge>
            </div>
            <ButtonLink href={t.ticket.url} external size="lg" className="mt-4 w-full">
              Web de entradas <ExternalLink className="h-4 w-4" />
            </ButtonLink>
            <p className="mt-3 text-xs text-faint">La compra se hace en la web del proveedor; aquí no se gestionan pagos. Enlace y precio de demostración.</p>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <section>
          <h2 className="border-t-2 border-text pt-3 font-display text-4xl">El evento</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text/85">{t.description}</p>
          <h3 className="mt-8 font-mono text-[11px] uppercase tracking-wider text-muted">Acceso</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{club.access}</p>
        </section>
        <section>
          <h2 className="border-t-2 border-text pt-3 font-display text-4xl">Cómo llegar</h2>
          <div className="mt-4 overflow-hidden rounded-sm border border-line"><MiniMap lat={club.lat} lng={club.lng} label={club.name} /></div>
          <Link href="/#mapa" className="mt-3 inline-block font-mono text-[11px] uppercase tracking-wider text-muted hover:text-accent">Ver todos los clubs en el mapa →</Link>
        </section>
      </div>

      {more.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 border-t-2 border-text pt-3 font-display text-4xl">Más en {club.name}</h2>
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-3">{more.map((m) => <EventCard key={m.slug} e={m} now={now} />)}</div>
        </section>
      )}
    </article>
  );
}
