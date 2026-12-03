"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search, X } from "lucide-react";
import { Agenda } from "@/components/event-card";
import { Section, PageShell } from "@/components/section";
import { buttonClass, EmptyState } from "@/components/ui";
import { cn, DISTRICTS } from "@/lib/utils";
import { useCategories, useClubs, useNow, useUpcomingEvents } from "@/data/hooks";
import { activeFilterCount, filterEvents, type EventFilters } from "@/domain/search";
import { nightYmd, upcomingNights } from "@/domain/night";

const PAGE = 20;

/** Filtros guardados en la URL (?q=&dia=&estilo=&zona=) para poder compartir una búsqueda. */
function useUrlFilters(): [EventFilters, (patch: Partial<EventFilters>) => void] {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const filters: EventFilters = {
    q: params.get("q") ?? "",
    dia: params.get("dia"),
    estilo: params.get("estilo"),
    zona: params.get("zona"),
  };
  const set = (patch: Partial<EventFilters>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const qs = next.toString();
    router.replace(`${path}${qs ? `?${qs}` : ""}`, { scroll: false });
  };
  return [filters, set];
}

export function AgendaView() {
  const now = useNow();
  const events = useUpcomingEvents(now);
  const categories = useCategories();
  const clubs = useClubs();
  const [f, setF] = useUrlFilters();
  const [q, setQ] = useState(f.q ?? "");

  // La búsqueda se escribe al momento y se pasa a la URL con un pequeño retraso
  useEffect(() => {
    const t = setTimeout(() => q !== (f.q ?? "") && setF({ q }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  // Paginación: vuelve a 20 cuando cambia cualquier filtro
  const filterKey = [q, f.dia, f.estilo, f.zona].join("|");
  const [pager, setPager] = useState({ key: filterKey, n: PAGE });
  const limit = pager.key === filterKey ? pager.n : PAGE;

  const nights = useMemo(
    () => upcomingNights(now).map((n) => ({ ...n, count: events.filter((e) => nightYmd(e.starts_at) === n.ymd).length })),
    [events, now],
  );
  const list = filterEvents(events, { ...f, q });
  const active = activeFilterCount({ ...f, q });
  const districts = DISTRICTS.filter((d) => clubs.some((c) => c.district === d));

  return (
    <PageShell>
      <Section page id="agenda" title="Agenda" intro="Todos los eventos de las próximas semanas, ordenados por noche. Busca o filtra por día, estilo y barrio.">
        <div className="sticky top-16 z-20 -mx-4 space-y-3 border-b border-line bg-bg/95 px-4 pb-3 pt-3 backdrop-blur-md sm:mx-0 sm:rounded-b-2xl sm:px-0">
          <div className="flex gap-2">
            <label className="relative flex-1">
              <span className="sr-only">Buscar en la agenda</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar evento, club, artista, barrio…" className="field h-11 rounded-full pl-10 pr-10" type="search" />
              {q && (
                <button type="button" aria-label="Borrar búsqueda" onClick={() => { setQ(""); setF({ q: "" }); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-text"><X className="h-4 w-4" /></button>
              )}
            </label>
            <select aria-label="Barrio" value={f.zona ?? ""} onChange={(e) => setF({ zona: e.target.value || null })} className="field h-11 w-36 rounded-full py-0 text-sm sm:w-48">
              <option value="">Toda BCN</option>
              {districts.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto" role="group" aria-label="Elegir noche">
            {nights.map((d) => {
              const on = f.dia === d.ymd;
              return (
                <button
                  key={d.ymd}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setF({ dia: on ? null : d.ymd })}
                  className={cn("flex w-14 shrink-0 flex-col items-center rounded-xl py-1.5 transition-colors", on ? "bg-accent text-on-accent" : "bg-surface hover:bg-surface-3")}
                >
                  <span className={cn("text-[11px] font-medium capitalize", on ? "text-white/80" : "text-muted")}>{d.wd}</span>
                  <span className="font-display text-xl font-bold leading-tight">{d.day}</span>
                  <span className={cn("text-[10px]", on ? "text-white/80" : "text-faint")}>{d.count}</span>
                </button>
              );
            })}
          </div>
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {categories.map((c) => {
              const on = f.estilo === c.slug;
              return (
                <button key={c.slug} type="button" aria-pressed={on} onClick={() => setF({ estilo: on ? null : c.slug })} className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors", on ? "border-tropical bg-tropical text-tropical-ink" : "border-line-strong text-muted hover:border-accent hover:text-accent")}>
                  {c.name}
                </button>
              );
            })}
            {active > 0 && (
              <button type="button" onClick={() => { setQ(""); setF({ q: "", dia: null, estilo: null, zona: null }); }} className="ml-1 shrink-0 text-[13px] font-semibold text-accent hover:underline">
                Quitar filtros ✕
              </button>
            )}
          </div>
        </div>

        <p className="mb-4 mt-5 text-sm text-muted" aria-live="polite"><span className="font-semibold text-text">{list.length}</span> {list.length === 1 ? "evento" : "eventos"}</p>
        {list.length ? (
          <>
            <Agenda events={list.slice(0, limit)} now={now} />
            {limit < list.length && (
              <div className="mt-8 flex justify-center">
                <button type="button" onClick={() => setPager({ key: filterKey, n: limit + PAGE })} className={buttonClass("outline", "lg")}>
                  Más eventos ({list.length - limit}) <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <EmptyState title="No hay nada con esos filtros" text="Prueba otra noche u otro estilo." />
        )}
      </Section>
    </PageShell>
  );
}
