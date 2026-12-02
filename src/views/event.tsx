"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CalendarDays, Clock, ExternalLink, Info, MapPin, Music, ShieldCheck, Ticket } from "lucide-react";
import { allEvents, getTemplate, materialize, type TicketInfo } from "@/lib/data";
import { addHistory, useNow } from "@/lib/store";
import { Cover, ClubLogo } from "@/components/cover";
import { AgeBadge, Badge, ButtonLink, DemoBadge, SectionHeader } from "@/components/ui";
import { CalendarButton, EventFavoriteButton, ShareButton } from "@/components/interactive";
import { EventCard } from "@/components/event-card";
import { MiniMap } from "@/components/map-loader";
import { fmtLongDate, fmtTime } from "@/lib/utils";

const AVAILABILITY: Record<TicketInfo["availability"], [string, "ok" | "warn" | "danger" | "default"]> = {
  available: ["Entradas disponibles", "ok"],
  few_left: ["Últimas entradas", "warn"],
  sold_out: ["Agotadas", "danger"],
  unknown: ["Disponibilidad no confirmada", "default"],
};

export function EventView({ slug }: { slug: string }) {
  const t = getTemplate(slug)!;
  const now = useNow();
  useEffect(() => addHistory(slug), [slug]);
  const e = materialize(t, now);
  const club = e.clubData;
  const more = now ? allEvents(now).filter((x) => x.club === club.slug && x.slug !== slug).slice(0, 3) : [];
  const [avail, tone] = AVAILABILITY[t.ticket.availability];

  return (
    <article>
      <div className="relative">
        <Cover hue={t.hue} seed={t.slug} pattern={t.category} alt={t.title} priority className="h-[52vh] min-h-[340px] w-full sm:h-[60vh]">
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
        </Cover>
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-5xl px-4 pb-6 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <AgeBadge age={t.min_age} className="text-xs" />
              <Badge>{e.categoryData.name}</Badge>
              <DemoBadge />
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-5xl">{t.title}</h1>
            <Link href={`/discotecas/${club.slug}/`} className="mt-3 inline-flex items-center gap-2 text-text/80 hover:text-text">
              <ClubLogo name={club.name} hue={club.hue} size={28} className="rounded-lg" />
              <span className="font-medium">{club.name}</span>
              <span className="text-muted">· {club.district}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <div className="flex flex-wrap gap-2">
            <EventFavoriteButton slug={slug} kind="favorite" />
            <EventFavoriteButton slug={slug} kind="saved" />
            <CalendarButton title={`${t.title} · ${club.name}`} start={e.starts_at} end={e.ends_at} location={club.address} description={t.description} slug={slug} />
            <ShareButton title={t.title} text={`${t.title} en ${club.name}`} />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <InfoTile icon={CalendarDays} label="Fecha" value={now ? fmtLongDate(e.starts_at) : "…"} />
            <InfoTile icon={Clock} label="Horario" value={now ? `${fmtTime(e.starts_at)} – ${fmtTime(e.ends_at)}` : "…"} />
            <InfoTile icon={ShieldCheck} label="Edad mínima" value={`+${t.min_age} años`} highlight />
          </div>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold">Sobre el evento</h2>
            <p className="leading-relaxed text-text/85">{t.description}</p>
          </section>

          <section>
            <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold"><Music className="h-4 w-4 text-accent" /> Line-up</h2>
            <ul className="flex flex-wrap gap-2">
              {t.lineup.map((a) => <li key={a} className="rounded-full border border-line bg-surface px-4 py-2 text-sm">{a}</li>)}
            </ul>
          </section>

          <section className="rounded-3xl border border-line bg-surface p-5">
            <h2 className="mb-2 flex items-center gap-2 font-semibold"><Info className="h-4 w-4 text-accent" /> Condiciones de acceso</h2>
            <p className="text-sm leading-relaxed text-muted">
              Edad mínima del evento: <strong className="text-text">{t.min_age} años</strong>. {club.access}
            </p>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-line bg-surface p-5">
            <h2 className="mb-4 flex items-center gap-2 font-display font-semibold"><Ticket className="h-4 w-4 text-accent" /> Entradas</h2>
            <div className="rounded-2xl border border-line bg-surface-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">{t.ticket.provider}</p>
                  <p className="text-xs text-muted">Enlace de venta (demo)</p>
                </div>
                <Badge tone={tone}>{avail}</Badge>
              </div>
              <p className="mt-3 text-lg font-semibold">
                {t.ticket.price_verified && t.ticket.price_min != null ? (
                  `${t.ticket.price_min} € – ${t.ticket.price_max} €`
                ) : (
                  <span className="text-sm font-normal text-muted">Precio no confirmado</span>
                )}
              </p>
              <ButtonLink href={t.ticket.url} external className="mt-3 w-full">
                Ir a la web de entradas <ExternalLink className="h-4 w-4" />
              </ButtonLink>
              <p className="mt-2 text-[11px] text-faint">La compra se haría en la web del proveedor; ORIVEXY no gestiona pagos. Enlace y precio de demostración.</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-line bg-surface">
            <MiniMap lat={club.lat} lng={club.lng} label={club.name} />
            <div className="p-4">
              <p className="flex items-start gap-2 text-sm"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {club.address}</p>
              <Link href="/#mapa" className="mt-2 inline-block text-sm text-muted hover:text-text hover:underline">Ver en el mapa →</Link>
            </div>
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <section className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
          <SectionHeader title={`Más en ${club.name}`} href={`/discotecas/${club.slug}/`} />
          <div className="grid gap-4 sm:grid-cols-3">{more.map((m) => <EventCard key={m.slug} e={m} />)}</div>
        </section>
      )}
    </article>
  );
}

function InfoTile({ icon: Icon, label, value, highlight }: { icon: typeof Clock; label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted"><Icon className="h-3.5 w-3.5" /> {label}</p>
      <p className={`mt-1 font-semibold first-letter:uppercase ${highlight ? "text-accent" : ""}`}>{value}</p>
    </div>
  );
}
