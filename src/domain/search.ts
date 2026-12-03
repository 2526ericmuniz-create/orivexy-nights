import type { EventItem } from "./types";
import { nightYmd } from "./night";

/** Texto sin tildes y en minúsculas, para buscar. */
export const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export interface EventFilters {
  q?: string;
  /** Noche "YYYY-MM-DD". */
  dia?: string | null;
  /** Slug de la categoría. */
  estilo?: string | null;
  /** Distrito. */
  zona?: string | null;
}

export function matchesQuery(e: EventItem, q: string) {
  const qn = normalize(q).trim();
  if (!qn) return true;
  return normalize([e.title, e.clubData.name, e.clubData.district, e.clubData.area, e.categoryData.name, ...e.lineup].join(" ")).includes(qn);
}

export function filterEvents(events: EventItem[], f: EventFilters) {
  return events.filter(
    (e) =>
      (!f.dia || nightYmd(e.starts_at) === f.dia) &&
      (!f.estilo || e.category === f.estilo) &&
      (!f.zona || e.clubData.district === f.zona) &&
      matchesQuery(e, f.q ?? ""),
  );
}

export const activeFilterCount = (f: EventFilters) => [f.q, f.dia, f.estilo, f.zona].filter(Boolean).length;

/** Los más populares primero. */
export const topEvents = (events: EventItem[], n = 10) => [...events].sort((a, b) => b.interest - a.interest).slice(0, n);
