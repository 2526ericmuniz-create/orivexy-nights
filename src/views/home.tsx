"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Bus, ChevronDown, GlassWater, HeartHandshake, IdCard, MapPin, Phone, Search, ShieldCheck, Sparkles, Trash2, X,
} from "lucide-react";
import { allEvents, CATEGORIES, CLUBS, getTemplate, materialize, type EventItem } from "@/lib/data";
import { clearLocal, toggleIn, useLocalData, useNow } from "@/lib/store";
import { ClubCard, EventCard, EventRow, liveLabel, Rail, RailItem } from "@/components/event-card";
import { Cover } from "@/components/cover";
import { AgeBadge, ButtonLink, buttonClass, DemoBadge, EmptyState } from "@/components/ui";
import { EventFavoriteButton } from "@/components/interactive";
import { ClubsMap, type MapClub } from "@/components/map-loader";
import { cn, DISTRICTS, fmtEventDate, fmtTime, madridYmd } from "@/lib/utils";

/* ---------- utilidades ---------- */

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
/** Fecha de "noche" (de 06:00 a 06:00) en Barcelona. */
const nightYmd = (d: Date) => madridYmd(new Date(d.getTime() - 6 * 3600_000));

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Section({ id, eyebrow, title, subtitle, children, action }: { id: string; eyebrow?: string; title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="mt-20 scroll-mt-24 sm:mt-28">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          {eyebrow && <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
          <h2 id={`${id}-t`} className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

/* ---------- página ---------- */

export function HomeView() {
  const now = useNow();
  const hourKey = Math.floor(now.getTime() / 600_000); // recálculo cada 10 min
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const events = useMemo(() => allEvents(now), [hourKey]);

  // Estado del explorador (compartido con el buscador del hero y las tarjetas de estilos)
  const [q, setQ] = useState("");
  const [day, setDay] = useState<string | null>(null);
  const [cat, setCat] = useState<string | null>(null);
  const [zona, setZona] = useState<string | null>(null);
  const [popular, setPopular] = useState(false);

  const goExplore = (patch: { q?: string; cat?: string | null; day?: string | null }) => {
    if (patch.q !== undefined) setQ(patch.q);
    if (patch.cat !== undefined) setCat(patch.cat);
    if (patch.day !== undefined) setDay(patch.day);
    requestAnimationFrame(() => scrollToId("explorar"));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <Hero events={events} now={now} onSearch={(text) => goExplore({ q: text })} onTonight={() => goExplore({ day: nightYmd(now) })} />
      <Tonight events={events} now={now} />
      <Explore
        events={events}
        now={now}
        state={{ q, day, cat, zona, popular }}
        set={{ setQ, setDay, setCat, setZona, setPopular }}
      />
      <Top10 events={events} />
      <Styles events={events} onPick={(slug) => goExplore({ cat: slug })} />
      <MapSection events={events} />
      <ClubsSection events={events} />
      <Favorites now={now} />
      <Guide />
      <Faq />
    </div>
  );
}

/* ---------- HERO ---------- */

function Hero({ events, now, onSearch, onTonight }: { events: EventItem[]; now: Date; onSearch: (q: string) => void; onTonight: () => void }) {
  const featured = events.filter((e) => e.featured).slice(0, 5);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [text, setText] = useState("");
  useEffect(() => {
    if (paused || featured.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % featured.length), 6000);
    return () => clearInterval(t);
  }, [paused, featured.length]);
  const e = featured[i % Math.max(1, featured.length)];
  const weekCount = events.filter((x) => x.starts_at.getTime() < now.getTime() + 7 * 86400_000).length;
  const tonightCount = events.filter((x) => nightYmd(x.starts_at) === nightYmd(now)).length;

  return (
    <section id="inicio" className="relative grid scroll-mt-24 gap-8 pt-8 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
      <div className="pointer-events-none absolute -left-40 -top-24 h-96 w-96 animate-glow rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 animate-glow rounded-full bg-violet/20 blur-3xl" />

      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-accent" /> Barcelona ·{" "}
          {tonightCount
            ? `${tonightCount} ${tonightCount === 1 ? "evento" : "eventos"} esta noche`
            : `${weekCount} eventos en los próximos 7 días`}
        </p>
        <h1 className="mt-5 font-display text-[2.6rem] font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
          La noche de
          <br />
          <span className="bg-gradient-to-r from-accent via-[#ff7ab0] to-violet bg-clip-text text-transparent">Barcelona</span>, en un solo sitio.
        </h1>
        <p className="mt-5 max-w-lg text-base text-muted sm:text-lg">
          Descubre discotecas y eventos, filtra por día, zona y estilo, y guarda tus planes. Sin registros.
        </p>

        <form
          role="search"
          className="mt-7 flex max-w-xl gap-2"
          onSubmit={(ev) => {
            ev.preventDefault();
            onSearch(text.trim());
          }}
        >
          <label className="relative flex-1">
            <span className="sr-only">Buscar eventos, discotecas o artistas</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" />
            <input value={text} onChange={(x) => setText(x.target.value)} placeholder="Techno, Gràcia, Nébula…" className="field h-13 rounded-full pl-12 text-[15px]" type="search" />
          </label>
          <button type="submit" className={buttonClass("primary", "lg", "h-13")}>Buscar</button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={onTonight} className="rounded-full bg-text px-4 py-2 text-sm font-semibold text-bg transition hover:opacity-90">Esta noche</button>
          {CATEGORIES.slice(0, 4).map((c) => (
            <button key={c.slug} type="button" onClick={() => onSearch(c.name)} className="rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-line-strong hover:text-text">
              {c.name}
            </button>
          ))}
        </div>

        <dl className="mt-9 grid max-w-md grid-cols-3 gap-4">
          {[
            [weekCount, "eventos esta semana"],
            [CLUBS.length, "discotecas"],
            [CATEGORIES.length, "estilos"],
          ].map(([n, l]) => (
            <div key={l as string}>
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-3xl font-bold tabular-nums">{n}</dd>
              <dd className="text-xs text-muted">{l}</dd>
            </div>
          ))}
        </dl>
      </div>

      {e && (
        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-[0_40px_120px_-40px_rgb(255_61_129/0.45)]">
            <Link href={`/eventos/${e.slug}/`} className="block" aria-label={`Evento destacado: ${e.title}`}>
              <Cover key={e.slug} hue={e.hue} seed={e.slug} pattern={e.category} className="animate-rise aspect-[4/5] sm:aspect-[5/4]">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Destacado</span>
                  <AgeBadge age={e.min_age} />
                  <DemoBadge />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/75">{fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}</p>
                  <p className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{e.title}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-white/80"><MapPin className="h-4 w-4" /> {e.clubData.name} · {e.clubData.district}</p>
                  <span className={buttonClass("primary", "md", "mt-5")}>Ver evento <ArrowRight className="h-4 w-4" /></span>
                </div>
              </Cover>
            </Link>
            <div className="absolute right-5 top-5"><EventFavoriteButton slug={e.slug} kind="saved" compact /></div>
          </div>
          <div className="mt-4 flex justify-center gap-2" role="tablist" aria-label="Eventos destacados">
            {featured.map((f, k) => (
              <button
                key={f.slug}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={f.title}
                onClick={() => setI(k)}
                className={cn("h-2 rounded-full transition-all", k === i ? "w-8 bg-accent" : "w-2 bg-white/25 hover:bg-white/45")}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- ESTA NOCHE ---------- */

function Tonight({ events, now }: { events: EventItem[]; now: Date }) {
  const night = nightYmd(now);
  let list = events.filter((e) => nightYmd(e.starts_at) === night);
  let title = "Esta noche";
  if (!list.length) {
    const next = events[0];
    if (!next) return null;
    list = events.filter((e) => nightYmd(e.starts_at) === nightYmd(next.starts_at));
    title = `Próxima noche: ${fmtEventDate(next.starts_at)}`;
  }
  return (
    <Section id="esta-noche" eyebrow="En directo" title={title} subtitle="Lo que empieza en las próximas horas, con cuenta atrás.">
      <Rail>
        {list.map((e) => (
          <RailItem key={e.slug}><EventCard e={e} now={now} /></RailItem>
        ))}
      </Rail>
    </Section>
  );
}

/* ---------- EXPLORAR ---------- */

function Explore({
  events, now, state, set,
}: {
  events: EventItem[];
  now: Date;
  state: { q: string; day: string | null; cat: string | null; zona: string | null; popular: boolean };
  set: { setQ: (v: string) => void; setDay: (v: string | null) => void; setCat: (v: string | null) => void; setZona: (v: string | null) => void; setPopular: (v: boolean) => void };
}) {
  const [shown, setShown] = useState(9);
  const qn = norm(state.q).trim();
  useEffect(() => setShown(9), [state.q, state.day, state.cat, state.zona, state.popular]);

  const days = useMemo(() => {
    const out: { ymd: string; label: string; sub: string; count: number }[] = [];
    for (let k = 0; k < 14; k++) {
      const d = new Date(now.getTime() - 6 * 3600_000 + k * 86400_000);
      const ymd = madridYmd(d);
      const count = events.filter((e) => nightYmd(e.starts_at) === ymd).length;
      const [y, m, dd] = ymd.split("-").map(Number);
      const date = new Date(Date.UTC(y, m - 1, dd, 12));
      out.push({
        ymd,
        label: k === 0 ? "Hoy" : k === 1 ? "Mañana" : new Intl.DateTimeFormat("es-ES", { weekday: "short", timeZone: "UTC" }).format(date),
        sub: String(dd),
        count,
      });
    }
    return out;
  }, [events, now]);

  let list = events.filter(
    (e) =>
      (!state.day || nightYmd(e.starts_at) === state.day) &&
      (!state.cat || e.category === state.cat) &&
      (!state.zona || e.clubData.district === state.zona) &&
      (!qn || norm([e.title, e.clubData.name, e.clubData.district, e.clubData.area, e.categoryData.name, ...e.lineup].join(" ")).includes(qn)),
  );
  if (state.popular) list = [...list].sort((a, b) => b.interest - a.interest);
  const active = [state.q, state.day, state.cat, state.zona].filter(Boolean).length + (state.popular ? 1 : 0);
  const districts = DISTRICTS.filter((d) => CLUBS.some((c) => c.district === d));

  return (
    <Section id="explorar" eyebrow="Explorar" title="Encuentra tu noche" subtitle="Busca y filtra por día, estilo y zona.">
      <div className="space-y-4">
        <label className="relative block">
          <span className="sr-only">Buscar</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" />
          <input value={state.q} onChange={(e) => set.setQ(e.target.value)} placeholder="Eventos, discotecas, artistas, estilos, barrios…" className="field h-12 rounded-full pl-12 pr-12 text-[15px]" type="search" />
          {state.q && (
            <button type="button" aria-label="Borrar búsqueda" onClick={() => set.setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted hover:text-text">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>

        {/* Selector de días */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Elegir día">
          {days.map((d) => {
            const on = state.day === d.ymd;
            return (
              <button
                key={d.ymd}
                type="button"
                aria-pressed={on}
                disabled={!d.count}
                onClick={() => set.setDay(on ? null : d.ymd)}
                className={cn(
                  "flex w-[68px] shrink-0 flex-col items-center rounded-2xl border px-2 py-2.5 transition disabled:opacity-35",
                  on ? "border-accent bg-accent text-white" : "border-line bg-surface hover:border-line-strong",
                )}
              >
                <span className={cn("text-[11px] font-semibold uppercase tracking-wide", on ? "text-white/90" : "text-muted")}>{d.label}</span>
                <span className="font-display text-xl font-bold">{d.sub}</span>
                <span className={cn("text-[10.5px]", on ? "text-white/90" : "text-faint")}>{d.count} ev.</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="no-scrollbar -mx-4 flex max-w-full gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((c) => {
              const on = state.cat === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => set.setCat(on ? null : c.slug)}
                  className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium transition", on ? "bg-text text-bg" : "border border-line text-muted hover:border-line-strong hover:text-text")}
                >
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: `hsl(${c.hue} 90% 60%)` }} />
                  {c.name}
                </button>
              );
            })}
          </div>
          <select aria-label="Zona" value={state.zona ?? ""} onChange={(e) => set.setZona(e.target.value || null)} className="field h-10 w-auto rounded-full py-0 text-sm">
            <option value="">Toda Barcelona</option>
            {districts.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <button
            type="button"
            aria-pressed={state.popular}
            onClick={() => set.setPopular(!state.popular)}
            className={cn("h-10 rounded-full px-4 text-sm font-medium transition", state.popular ? "bg-accent text-white" : "border border-line text-muted hover:text-text")}
          >
            Más populares
          </button>
          {active > 0 && (
            <button type="button" onClick={() => { set.setQ(""); set.setDay(null); set.setCat(null); set.setZona(null); set.setPopular(false); }} className="inline-flex h-10 items-center gap-1.5 px-2 text-sm text-muted hover:text-text">
              <X className="h-4 w-4" /> Quitar filtros
            </button>
          )}
        </div>

        <p className="text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? "evento" : "eventos"}</p>

        {list.length ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, shown).map((e) => <EventCard key={e.slug} e={e} now={now} />)}
            </div>
            {shown < list.length && (
              <div className="flex justify-center pt-2">
                <button type="button" onClick={() => setShown((s) => s + 9)} className={buttonClass("outline", "lg")}>
                  Ver más eventos <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <EmptyState title="Sin resultados" text="Prueba con otro día, otro estilo o quita algún filtro." />
        )}
      </div>
    </Section>
  );
}

/* ---------- TOP 10 ---------- */

function Top10({ events }: { events: EventItem[] }) {
  const top = [...events].sort((a, b) => b.interest - a.interest).slice(0, 10);
  return (
    <Section id="top" eyebrow="Ranking" title="Top 10 de la semana" subtitle="Los eventos que más interés están generando (popularidad de demostración).">
      <ol className="grid gap-3 lg:grid-cols-2">
        {top.map((e, i) => (
          <li key={e.slug} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-3 pr-4 transition hover:border-line-strong">
            <span className={cn("w-12 shrink-0 text-center font-display text-3xl font-bold tabular-nums", i < 3 ? "text-accent" : "text-faint")}>{String(i + 1).padStart(2, "0")}</span>
            <Link href={`/eventos/${e.slug}/`} className="flex min-w-0 flex-1 items-center gap-4">
              <Cover hue={e.hue} seed={e.slug} pattern={e.category} className="h-16 w-16 shrink-0 rounded-xl" />
              <span className="min-w-0">
                <span className="block truncate font-semibold group-hover:text-accent">{e.title}</span>
                <span className="block truncate text-sm text-muted">{e.clubData.name} · {fmtEventDate(e.starts_at)}</span>
              </span>
            </Link>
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
    <Section id="estilos" eyebrow="Estilos" title="¿Qué te apetece escuchar?" subtitle="Elige un estilo y te mostramos sus próximos eventos.">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {CATEGORIES.map((c) => {
          const n = events.filter((e) => e.category === c.slug).length;
          return (
            <button key={c.slug} type="button" onClick={() => onPick(c.slug)} className="group overflow-hidden rounded-3xl border border-line text-left transition hover:-translate-y-1 hover:border-line-strong">
              <Cover hue={c.hue} seed={c.slug} pattern={c.slug} className="aspect-[4/3]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-lg font-semibold text-white">{c.name}</p>
                  <p className="text-xs text-white/75">{n} {n === 1 ? "evento" : "eventos"}</p>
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
    // El mapa solo se carga cuando la sección se acerca a la pantalla
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => en.isIntersecting && (setVisible(true), io.disconnect()), { rootMargin: "400px" });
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
    <Section id="mapa" eyebrow="Mapa" title="Discotecas en el mapa" subtitle="El número de cada punto indica sus eventos próximos. Pulsa una discoteca para ver su próximo evento.">
      <div ref={ref}>{visible ? <ClubsMap clubs={data} /> : <div className="h-[58vh] animate-pulse rounded-3xl bg-surface-2" />}</div>
    </Section>
  );
}

/* ---------- DISCOTECAS ---------- */

function ClubsSection({ events }: { events: EventItem[] }) {
  return (
    <Section id="discotecas" eyebrow="Discotecas" title="Clubs de Barcelona" subtitle="Cada discoteca con su ambiente, condiciones de acceso y próximos eventos.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CLUBS.map((c) => <ClubCard key={c.slug} c={c} upcoming={events.filter((e) => e.club === c.slug).length} />)}
      </div>
    </Section>
  );
}

/* ---------- FAVORITOS ---------- */

type Tab = "favEvents" | "savedEvents" | "favClubs" | "history";
const TABS: [Tab, string][] = [["savedEvents", "Guardados"], ["favEvents", "Favoritos"], ["favClubs", "Discotecas"], ["history", "Vistos"]];

function Favorites({ now }: { now: Date }) {
  const data = useLocalData();
  const [tab, setTab] = useState<Tab>("savedEvents");
  const total = data.favEvents.length + data.savedEvents.length + data.favClubs.length + data.history.length;
  const items = tab === "favClubs" ? [] : data[tab].map(getTemplate).filter((t) => !!t).map((t) => materialize(t!, now));
  return (
    <Section id="favoritos" eyebrow="Tus planes" title="Favoritos y guardados" subtitle="Se guardan solo en este navegador. No necesitas cuenta.">
      <div role="tablist" className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {TABS.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium transition", tab === k ? "bg-text text-bg" : "border border-line text-muted hover:text-text")}>
            {label} <span className="ml-1 opacity-60">{data[k].length}</span>
          </button>
        ))}
      </div>
      {tab === "favClubs" ? (
        data.favClubs.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.favClubs.map((s) => CLUBS.find((c) => c.slug === s)).filter(Boolean).map((c) => <ClubCard key={c!.slug} c={c!} />)}
          </div>
        ) : (
          <EmptyState title="Aún no tienes discotecas favoritas" text="Pulsa «Favorita» en la página de una discoteca." />
        )
      ) : items.length ? (
        <ul className="grid gap-3 lg:grid-cols-2">
          {items.map((e) => (
            <li key={e.slug}>
              <EventRow
                e={e}
                right={tab !== "history" ? (
                  <button type="button" aria-label="Quitar" onClick={() => toggleIn(tab, e.slug)} className="rounded-full p-2.5 text-faint transition hover:bg-white/5 hover:text-danger"><X className="h-5 w-5" /></button>
                ) : null}
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={tab === "history" ? "Todavía no has abierto ningún evento" : "Aquí aparecerán tus planes"}
          text="Pulsa el marcador de cualquier evento para guardarlo o el corazón para marcarlo como favorito."
          action={<button type="button" onClick={() => scrollToId("explorar")} className={buttonClass("primary", "md")}>Explorar eventos</button>}
        />
      )}
      {total > 0 && (
        <button type="button" onClick={() => confirm("¿Borrar favoritos, guardados e historial de este navegador?") && clearLocal()} className="mt-6 inline-flex items-center gap-2 text-sm text-faint transition hover:text-danger">
          <Trash2 className="h-4 w-4" /> Borrar mis datos de este navegador
        </button>
      )}
    </Section>
  );
}

/* ---------- GUÍA ---------- */

const TIPS = [
  { icon: IdCard, title: "Lleva tu documento", text: "DNI, NIE o pasaporte original. Sin documento, la mayoría de locales no permiten la entrada." },
  { icon: ShieldCheck, title: "Respeta la edad", text: "Cada evento indica su edad mínima. Las sesiones +16 no sirven alcohol a menores de 18." },
  { icon: Bus, title: "Planifica la vuelta", text: "Consulta antes los horarios del transporte nocturno en la web oficial de TMB o reserva taxi." },
  { icon: HeartHandshake, title: "Noche sin agresiones", text: "Si sufres o ves una agresión, avisa al personal del local. No estás sola/o." },
  { icon: GlassWater, title: "Cuídate", text: "Bebe agua, haz pausas y no conduzcas si has bebido. Cuida también de tu grupo." },
  { icon: Phone, title: "Emergencias: 112", text: "Para cualquier emergencia, llama al 112. Es gratuito y funciona las 24 horas." },
];

function Guide() {
  return (
    <Section id="guia" eyebrow="Guía" title="Consejos para tu noche" subtitle="Lo básico para disfrutar con seguridad.">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TIPS.map((t) => (
          <div key={t.title} className="rounded-3xl border border-line bg-surface p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft"><t.icon className="h-5 w-5 text-accent" /></span>
            <h3 className="mt-4 font-semibold">{t.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- FAQ ---------- */

const FAQ = [
  ["¿Necesito crear una cuenta?", "No. Puedes guardar eventos y discotecas sin registrarte: se guardan en tu navegador y puedes borrarlos cuando quieras."],
  ["¿Puedo comprar entradas aquí?", "No. Cada evento enlaza a la web de entradas del organizador. ORIVEXY NIGHTS no gestiona pagos ni reservas."],
  ["¿Los precios son definitivos?", "Solo mostramos precio cuando está confirmado. Si pone «Precio no confirmado», consúltalo en la web de entradas."],
  ["¿Qué significa +16 o +18?", "Es la edad mínima para entrar a ese evento. El local puede pedir documentación en la puerta y aplicar su derecho de admisión."],
  ["¿Los datos son reales?", "Esta es una versión de demostración: las discotecas, eventos y precios marcados como DEMO son ficticios."],
  ["¿Usáis mi ubicación?", "Solo si pulsas «Cerca de mí» en el mapa, y únicamente en tu dispositivo para centrar el mapa. No se guarda ni se envía."],
];

function Faq() {
  return (
    <Section id="faq" eyebrow="Ayuda" title="Preguntas frecuentes">
      <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group px-5 py-4 open:bg-surface-2/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <ButtonLink href="#inicio" variant="outline">Volver arriba</ButtonLink>
      </div>
    </Section>
  );
}
