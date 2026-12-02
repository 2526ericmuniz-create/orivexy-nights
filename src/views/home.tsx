"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Search, Trash2, X } from "lucide-react";
import { allEvents, CATEGORIES, CLUBS, getTemplate, materialize, type EventItem } from "@/lib/data";
import { clearLocal, toggleIn, useLocalData, useNow } from "@/lib/store";
import { Agenda, ClubCard, EventCard, EventRow, Rail, RailItem } from "@/components/event-card";
import { Cover } from "@/components/cover";
import { AgeBadge, buttonClass, DemoBadge, EmptyState } from "@/components/ui";
import { EventFavoriteButton } from "@/components/interactive";
import { ClubsMap, type MapClub } from "@/components/map-loader";
import { cn, DISTRICTS, fmtDate, fmtEventDate, fmtTime, madridYmd } from "@/lib/utils";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
/** Fecha de "noche" (de 06:00 a 06:00) en Barcelona. */
const nightYmd = (d: Date) => madridYmd(new Date(d.getTime() - 6 * 3600_000));
const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function Section({ id, n, title, intro, children }: { id: string; n: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="mt-20 scroll-mt-20 sm:mt-28">
      <header className="mb-8 grid gap-3 border-t-2 border-text pt-3 sm:grid-cols-[1fr_minmax(0,22rem)] sm:items-end">
        <div className="flex items-start gap-4">
          <span className="pt-2 font-mono text-xs text-accent">{n}</span>
          <h2 id={`${id}-t`} className="font-display text-5xl sm:text-7xl">{title}</h2>
        </div>
        {intro && <p className="text-sm leading-relaxed text-muted sm:pb-2 sm:text-right">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

export function HomeView() {
  const now = useNow();
  const tick = Math.floor(now.getTime() / 600_000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const events = useMemo(() => allEvents(now), [tick]);

  const [q, setQ] = useState("");
  const [day, setDay] = useState<string | null>(null);
  const [cat, setCat] = useState<string | null>(null);
  const [zona, setZona] = useState<string | null>(null);

  const go = (patch: { q?: string; cat?: string | null; day?: string | null }) => {
    if (patch.q !== undefined) setQ(patch.q);
    if (patch.cat !== undefined) setCat(patch.cat);
    if (patch.day !== undefined) setDay(patch.day);
    requestAnimationFrame(() => scrollToId("agenda"));
  };

  return (
    <>
      <Hero events={events} now={now} onSearch={(text) => go({ q: text })} onDay={(d) => go({ day: d })} onCat={(c) => go({ cat: c })} />
      <Ticker events={events} />
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <Tonight events={events} now={now} />
        <AgendaSection events={events} now={now} state={{ q, day, cat, zona }} set={{ setQ, setDay, setCat, setZona }} />
        <Top10 events={events} />
        <Styles events={events} onPick={(slug) => go({ cat: slug })} />
        <MapSection events={events} />
        <ClubsSection events={events} />
        <Plans now={now} />
        <Guide />
        <Faq />
      </div>
    </>
  );
}

/* ---------- PORTADA ---------- */

function Hero({ events, now, onSearch, onDay, onCat }: { events: EventItem[]; now: Date; onSearch: (q: string) => void; onDay: (ymd: string) => void; onCat: (c: string) => void }) {
  const featured = events.filter((e) => e.featured).slice(0, 6);
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const e = featured[i % Math.max(1, featured.length)];
  const week = events.filter((x) => x.starts_at.getTime() < now.getTime() + 7 * 86400_000).length;
  const tonight = events.filter((x) => nightYmd(x.starts_at) === nightYmd(now)).length;
  // Viernes de esta semana (o hoy si ya es fin de semana)
  const fri = (() => {
    for (let k = 0; k < 7; k++) {
      const d = new Date(now.getTime() - 6 * 3600_000 + k * 86400_000);
      const dow = new Date(`${madridYmd(d)}T12:00:00Z`).getUTCDay();
      if (dow === 5 || dow === 6 || dow === 0) return madridYmd(d);
    }
    return null;
  })();

  return (
    <section id="inicio" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
        <div className="flex flex-col">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Barcelona · <span className="text-text">{fmtDate(now, { weekday: "long", day: "numeric", month: "long" })}</span>
          </p>
          <h1 className="mt-5 font-display text-[19vw] leading-[0.86] sm:text-[8.2rem] lg:text-[7.4rem] xl:text-[8.6rem]">
            Qué hay
            <br />
            esta <span className="text-accent">noche</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            La agenda de discotecas de Barcelona, día a día. Filtra por estilo y barrio, guarda tus planes y mira dónde queda cada club.
          </p>

          <form
            role="search"
            className="mt-7 flex max-w-xl border border-line-strong focus-within:border-accent"
            onSubmit={(ev) => {
              ev.preventDefault();
              onSearch(text.trim());
            }}
          >
            <label className="relative flex-1">
              <span className="sr-only">Buscar eventos, discotecas, artistas o barrios</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
              <input value={text} onChange={(x) => setText(x.target.value)} placeholder="Techno, Gràcia, Nébula…" className="h-12 w-full bg-transparent pl-10 pr-3 text-[15px] outline-none placeholder:text-faint" type="search" />
            </label>
            <button type="submit" className="bg-accent px-5 text-[13px] font-semibold uppercase tracking-wide text-black hover:bg-[#e6ff7a]">Buscar</button>
          </form>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px] uppercase tracking-wider">
            <li><button type="button" onClick={() => onDay(nightYmd(now))} className="text-text underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Esta noche ({tonight})</button></li>
            {fri && <li><button type="button" onClick={() => onDay(fri)} className="text-muted hover:text-text">Este finde</button></li>}
            {CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.slug}><button type="button" onClick={() => onCat(c.slug)} className="text-muted hover:text-text">{c.name}</button></li>
            ))}
          </ul>

          <dl className="mt-auto grid grid-cols-3 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-wider text-muted lg:mt-12">
            <div><dd className="font-display text-4xl normal-case text-text">{week}</dd><dt>eventos en 7 días</dt></div>
            <div><dd className="font-display text-4xl normal-case text-text">{CLUBS.length}</dd><dt>discotecas</dt></div>
            <div><dd className="font-display text-4xl normal-case text-text">7/7</dd><dt>noches a la semana</dt></div>
          </dl>
        </div>

        {e && (
          <figure className="relative">
            <Link href={`/eventos/${e.slug}/`} className="group block">
              <Cover photo={e.photo} hue={e.hue} priority alt="" className="aspect-[4/5] rounded-sm">
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <span className="rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-black">Destacado</span>
                  <AgeBadge age={e.min_age} />
                  <DemoBadge />
                </div>
              </Cover>
              <figcaption className="mt-4 grid grid-cols-[1fr_auto] items-end gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[12px] uppercase tracking-wider text-accent">{fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}</p>
                  <p className="mt-1 truncate font-display text-4xl group-hover:text-accent">{e.title}</p>
                  <p className="mt-1 text-sm text-muted">{e.clubData.name} — {e.clubData.district} · {e.categoryData.name}</p>
                </div>
              </figcaption>
            </Link>
            <div className="absolute right-3 top-3"><EventFavoriteButton slug={e.slug} kind="saved" compact /></div>
            {featured.length > 1 && (
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {String(i + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
                </span>
                <div className="flex gap-1">
                  <button type="button" aria-label="Destacado anterior" onClick={() => setI((x) => (x - 1 + featured.length) % featured.length)} className="flex h-9 w-9 items-center justify-center border border-line-strong hover:border-text">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label="Destacado siguiente" onClick={() => setI((x) => (x + 1) % featured.length)} className="flex h-9 w-9 items-center justify-center border border-line-strong hover:border-text">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}

/* ---------- CINTA ---------- */

function Ticker({ events }: { events: EventItem[] }) {
  const items = events.slice(0, 14);
  if (!items.length) return null;
  const row = items.map((e) => (
    <Link key={e.slug} href={`/eventos/${e.slug}/`} className="flex shrink-0 items-center gap-3 px-6 hover:underline">
      <span className="font-mono text-[12px]">{fmtEventDate(e.starts_at)} {fmtTime(e.starts_at)}</span>
      <span className="font-display text-xl">{e.title}</span>
      <span className="font-mono text-[12px]">@ {e.clubData.name}</span>
      <span aria-hidden className="pl-3">✕</span>
    </Link>
  ));
  return (
    <div className="overflow-hidden border-b border-line bg-accent py-2.5 text-black" aria-label="Próximos eventos">
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row}
        <div aria-hidden className="flex">{row}</div>
      </div>
    </div>
  );
}

/* ---------- ESTA NOCHE ---------- */

function Tonight({ events, now }: { events: EventItem[]; now: Date }) {
  const night = nightYmd(now);
  let list = events.filter((e) => nightYmd(e.starts_at) === night);
  let title = "Esta noche";
  if (!list.length && events[0]) {
    list = events.filter((e) => nightYmd(e.starts_at) === nightYmd(events[0].starts_at));
    title = "Próxima noche";
  }
  if (!list.length) return null;
  return (
    <Section id="esta-noche" n="01" title={title} intro={`${fmtDate(list[0].starts_at, { weekday: "long", day: "numeric", month: "long" })}. Con cuenta atrás para lo que empieza en las próximas horas.`}>
      <Rail>{list.map((e) => <RailItem key={e.slug}><EventCard e={e} now={now} /></RailItem>)}</Rail>
    </Section>
  );
}

/* ---------- AGENDA ---------- */

function AgendaSection({
  events, now, state, set,
}: {
  events: EventItem[];
  now: Date;
  state: { q: string; day: string | null; cat: string | null; zona: string | null };
  set: { setQ: (v: string) => void; setDay: (v: string | null) => void; setCat: (v: string | null) => void; setZona: (v: string | null) => void };
}) {
  const [limit, setLimit] = useState(20);
  const qn = norm(state.q).trim();
  useEffect(() => setLimit(20), [state.q, state.day, state.cat, state.zona]);

  const days = useMemo(() => {
    const out: { ymd: string; wd: string; d: string; count: number }[] = [];
    for (let k = 0; k < 14; k++) {
      const ymd = madridYmd(new Date(now.getTime() - 6 * 3600_000 + k * 86400_000));
      const [y, m, dd] = ymd.split("-").map(Number);
      out.push({
        ymd,
        wd: k === 0 ? "Hoy" : k === 1 ? "Mañ." : new Intl.DateTimeFormat("es-ES", { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, dd, 12))),
        d: String(dd),
        count: events.filter((e) => nightYmd(e.starts_at) === ymd).length,
      });
    }
    return out;
  }, [events, now]);

  const list = events.filter(
    (e) =>
      (!state.day || nightYmd(e.starts_at) === state.day) &&
      (!state.cat || e.category === state.cat) &&
      (!state.zona || e.clubData.district === state.zona) &&
      (!qn || norm([e.title, e.clubData.name, e.clubData.district, e.clubData.area, e.categoryData.name, ...e.lineup].join(" ")).includes(qn)),
  );
  const active = [state.q, state.day, state.cat, state.zona].filter(Boolean).length;
  const districts = DISTRICTS.filter((d) => CLUBS.some((c) => c.district === d));

  return (
    <Section id="agenda" n="02" title="Agenda" intro="Todos los eventos de las próximas semanas, ordenados por noche. Busca o filtra por día, estilo y barrio.">
      <div className="sticky top-14 z-20 -mx-4 space-y-3 border-b border-line bg-bg/95 px-4 pb-3 pt-2 backdrop-blur sm:mx-0 sm:px-0">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Buscar en la agenda</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
            <input value={state.q} onChange={(e) => set.setQ(e.target.value)} placeholder="Buscar evento, club, artista, barrio…" className="field h-11 pl-10 pr-10" type="search" />
            {state.q && (
              <button type="button" aria-label="Borrar búsqueda" onClick={() => set.setQ("")} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-text"><X className="h-4 w-4" /></button>
            )}
          </label>
          <select aria-label="Barrio" value={state.zona ?? ""} onChange={(e) => set.setZona(e.target.value || null)} className="field h-11 w-36 py-0 text-sm sm:w-48">
            <option value="">Toda BCN</option>
            {districts.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="no-scrollbar flex gap-px overflow-x-auto" role="group" aria-label="Elegir noche">
          {days.map((d) => {
            const on = state.day === d.ymd;
            return (
              <button
                key={d.ymd}
                type="button"
                aria-pressed={on}
                onClick={() => set.setDay(on ? null : d.ymd)}
                className={cn("flex w-14 shrink-0 flex-col items-center py-1.5 transition-colors", on ? "bg-accent text-black" : "bg-surface hover:bg-surface-3")}
              >
                <span className={cn("font-mono text-[10px] uppercase", on ? "text-black/70" : "text-muted")}>{d.wd}</span>
                <span className="font-display text-xl leading-tight">{d.d}</span>
                <span className={cn("font-mono text-[10px]", on ? "text-black/70" : "text-faint")}>{d.count}</span>
              </button>
            );
          })}
        </div>
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((c) => {
            const on = state.cat === c.slug;
            return (
              <button key={c.slug} type="button" aria-pressed={on} onClick={() => set.setCat(on ? null : c.slug)} className={cn("shrink-0 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors", on ? "border-accent bg-accent text-black" : "border-line-strong text-muted hover:text-text")}>
                {c.name}
              </button>
            );
          })}
          {active > 0 && (
            <button type="button" onClick={() => { set.setQ(""); set.setDay(null); set.setCat(null); set.setZona(null); }} className="ml-1 shrink-0 font-mono text-[11px] uppercase tracking-wider text-accent hover:underline">
              Quitar filtros ✕
            </button>
          )}
        </div>
      </div>

      <p className="mb-6 mt-4 font-mono text-xs uppercase tracking-wider text-muted" aria-live="polite">{list.length} {list.length === 1 ? "evento" : "eventos"}</p>
      {list.length ? (
        <>
          <Agenda events={list.slice(0, limit)} now={now} />
          {limit < list.length && (
            <div className="mt-8 flex justify-center">
              <button type="button" onClick={() => setLimit((l) => l + 20)} className={buttonClass("outline", "lg")}>
                Más eventos ({list.length - limit}) <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState title="No hay nada con esos filtros" text="Prueba otra noche u otro estilo." />
      )}
    </Section>
  );
}

/* ---------- TOP 10 ---------- */

function Top10({ events }: { events: EventItem[] }) {
  const top = [...events].sort((a, b) => b.interest - a.interest).slice(0, 10);
  return (
    <Section id="top" n="03" title="Top 10" intro="Lo más guardado y visto esta semana (popularidad de demostración).">
      <ol className="grid gap-x-10 lg:grid-cols-2">
        {top.map((e, i) => (
          <li key={e.slug} className="group relative flex items-center gap-4 border-b border-line py-3">
            <span className={cn("w-14 shrink-0 font-display text-5xl tabular-nums", i < 3 ? "text-accent" : "text-faint")}>{i + 1}</span>
            <Cover photo={e.photo} hue={e.hue} className="aspect-square w-16 shrink-0 rounded-sm" />
            <span className="min-w-0 flex-1">
              <Link href={`/eventos/${e.slug}/`} className="block truncate font-display text-2xl after:absolute after:inset-0 group-hover:text-accent">{e.title}</Link>
              <span className="block truncate font-mono text-[11px] uppercase tracking-wider text-muted">{fmtEventDate(e.starts_at)} · {e.clubData.name}</span>
            </span>
            <AgeBadge age={e.min_age} />
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------- ESTILOS ---------- */

function Styles({ events, onPick }: { events: EventItem[]; onPick: (slug: string) => void }) {
  return (
    <Section id="estilos" n="04" title="Estilos" intro="Elige qué quieres escuchar y te llevamos a sus fechas.">
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {CATEGORIES.map((c) => {
          const evs = events.filter((e) => e.category === c.slug);
          return (
            <button key={c.slug} type="button" onClick={() => onPick(c.slug)} className="group relative bg-bg text-left">
              <Cover photo={c.photo} hue={c.hue} className="aspect-[4/3]">
                <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/25" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <span className="font-display text-3xl text-white group-hover:text-accent sm:text-4xl">{c.name}</span>
                  <span className="font-mono text-[11px] uppercase text-white/80">{evs.length} ev.</span>
                </div>
              </Cover>
            </button>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------- MAPA ---------- */

function MapSection({ events }: { events: EventItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        setVisible(true);
        io.disconnect();
      }
    }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const data = useMemo<MapClub[]>(
    () =>
      CLUBS.map((c) => {
        const mine = events.filter((e) => e.club === c.slug);
        const next = mine[0];
        return {
          id: c.slug, slug: c.slug, name: c.name, district: c.district, lat: c.lat, lng: c.lng, hue: c.hue,
          min_age: c.min_age, upcoming: mine.length, is_demo: true,
          next_event: next ? { title: next.title, slug: next.slug, when: `${fmtEventDate(next.starts_at)} · ${fmtTime(next.starts_at)}` } : null,
        };
      }),
    [events],
  );
  return (
    <Section id="mapa" n="05" title="Mapa" intro="Dónde está cada club. El número indica sus eventos próximos.">
      <div ref={ref}>{visible ? <ClubsMap clubs={data} /> : <div className="h-[58vh] animate-pulse bg-surface-2" />}</div>
    </Section>
  );
}

/* ---------- DISCOTECAS ---------- */

function ClubsSection({ events }: { events: EventItem[] }) {
  return (
    <Section id="discotecas" n="06" title="Discotecas" intro="Ambiente, acceso y próximas fechas de cada club.">
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {CLUBS.map((c) => <ClubCard key={c.slug} c={c} upcoming={events.filter((e) => e.club === c.slug).length} />)}
      </div>
    </Section>
  );
}

/* ---------- MIS PLANES ---------- */

type Tab = "favEvents" | "savedEvents" | "favClubs" | "history";
const TABS: [Tab, string][] = [["savedEvents", "Guardados"], ["favEvents", "Favoritos"], ["favClubs", "Clubs"], ["history", "Vistos"]];

function Plans({ now }: { now: Date }) {
  const data = useLocalData();
  const [tab, setTab] = useState<Tab>("savedEvents");
  const total = data.favEvents.length + data.savedEvents.length + data.favClubs.length + data.history.length;
  const items = tab === "favClubs" ? [] : data[tab].map(getTemplate).filter((t) => !!t).map((t) => materialize(t!, now));
  return (
    <Section id="favoritos" n="07" title="Mis planes" intro="Lo que guardas se queda en este navegador. Sin cuentas.">
      <div role="tablist" className="mb-6 flex gap-6 border-b border-line">
        {TABS.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("-mb-px border-b-2 pb-2 font-mono text-[12px] uppercase tracking-wider", tab === k ? "border-accent text-text" : "border-transparent text-muted hover:text-text")}>
            {label} <span className="text-faint">{data[k].length}</span>
          </button>
        ))}
      </div>
      {tab === "favClubs" ? (
        data.favClubs.length ? (
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {data.favClubs.map((s) => CLUBS.find((c) => c.slug === s)).filter(Boolean).map((c) => <ClubCard key={c!.slug} c={c!} />)}
          </div>
        ) : (
          <EmptyState title="Sin clubs favoritos" text="Pulsa «Favorita» en la ficha de una discoteca." />
        )
      ) : items.length ? (
        <div className="grid gap-x-10 lg:grid-cols-2">
          {items.map((e) => (
            <EventRow
              key={e.slug}
              e={e}
              right={tab !== "history" ? (
                <button type="button" aria-label="Quitar" onClick={() => toggleIn(tab, e.slug)} className="p-2.5 text-faint hover:text-danger"><X className="h-5 w-5" /></button>
              ) : null}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={tab === "history" ? "Aún no has abierto ningún evento" : "Todavía no hay planes"}
          text="Usa el marcador de cualquier evento para guardarlo aquí."
          action={<button type="button" onClick={() => scrollToId("agenda")} className={buttonClass("primary", "md")}>Ir a la agenda</button>}
        />
      )}
      {total > 0 && (
        <button type="button" onClick={() => confirm("¿Borrar guardados, favoritos e historial de este navegador?") && clearLocal()} className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-faint hover:text-danger">
          <Trash2 className="h-3.5 w-3.5" /> Borrar mis datos
        </button>
      )}
    </Section>
  );
}

/* ---------- GUÍA ---------- */

const TIPS: [string, string][] = [
  ["Lleva tu documento", "DNI, NIE o pasaporte original. Sin documento, la mayoría de locales no te dejarán entrar."],
  ["Respeta la edad", "Cada evento indica su edad mínima. En las sesiones +16 no se sirve alcohol a menores de 18."],
  ["Planifica la vuelta", "Mira antes los horarios del transporte nocturno en la web oficial de TMB o reserva un taxi."],
  ["Noche sin agresiones", "Si sufres o ves una agresión, avisa al personal del local o llama al 112."],
  ["Cuídate y cuida", "Bebe agua, haz pausas y no conduzcas si has bebido. No dejes sola a nadie de tu grupo."],
  ["Emergencias: 112", "Gratuito, 24 horas, en cualquier punto de España."],
];

function Guide() {
  return (
    <Section id="guia" n="08" title="Guía" intro="Lo básico para salir bien y volver mejor.">
      <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {TIPS.map(([t, d], i) => (
          <li key={t} className="border-t border-line py-5">
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-1 font-display text-2xl">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------- FAQ ---------- */

const FAQ: [string, string][] = [
  ["¿Necesito crear una cuenta?", "No. Lo que guardas se queda en tu navegador y puedes borrarlo cuando quieras."],
  ["¿Puedo comprar entradas aquí?", "No. Cada evento enlaza a la web de entradas del organizador. Aquí no se gestionan pagos."],
  ["¿Los precios son definitivos?", "Solo mostramos precio cuando está confirmado. Si pone «Precio no confirmado», consúltalo en la web de entradas."],
  ["¿Qué significa +16 o +18?", "La edad mínima para entrar. El local puede pedir documentación y reservarse el derecho de admisión."],
  ["¿Los eventos y las fotos son reales?", "No. Es una demo: discotecas, eventos y precios son ficticios, y las fotos son de bancos de imágenes libres, no de esos locales."],
  ["¿Usáis mi ubicación?", "Solo si pulsas «Cerca de mí» en el mapa, y únicamente en tu dispositivo. No se guarda ni se envía."],
];

function Faq() {
  return (
    <Section id="faq" n="09" title="Preguntas">
      <div className="border-t border-line">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-3xl pb-5 text-sm leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
