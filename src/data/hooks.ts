"use client";

import { useMemo, useSyncExternalStore } from "react";
import { catalog } from "./index";
import type { Club, EventItem } from "@/domain/types";

/** Momento de la compilación: el HTML estático se genera con esta fecha y luego se actualiza en el navegador. */
export const BUILD_TIME = new Date(Number(process.env.NEXT_PUBLIC_BUILD_TIME ?? 0) || Date.UTC(2026, 11, 2));

/** Reloj compartido con precisión de minuto (la misma fecha mientras no cambia el minuto). */
let current = BUILD_TIME;
function readNow() {
  if (Math.floor(current.getTime() / 60_000) !== Math.floor(Date.now() / 60_000)) current = new Date();
  return current;
}
function subscribeClock(onChange: () => void) {
  const t = setInterval(onChange, 15_000);
  return () => clearInterval(t);
}

/** Fecha actual: la de compilación al generar el HTML y la real en el navegador. */
export function useNow(): Date {
  return useSyncExternalStore(subscribeClock, readNow, () => BUILD_TIME);
}

/** Eventos próximos. Se recalculan cada 10 minutos, no en cada tic del reloj. */
export function useUpcomingEvents(now: Date) {
  const tick = Math.floor(now.getTime() / 600_000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => catalog.upcomingEvents(now), [tick]);
}

export function useEvent(slug: string, now: Date) {
  return useMemo(() => catalog.event(slug, now), [slug, now]);
}

/** Eventos a partir de una lista de slugs (guardados, historial…), ignorando los que ya no existen. */
export function useEventsBySlugs(slugs: string[], now: Date): EventItem[] {
  return useMemo(() => slugs.map((s) => catalog.event(s, now)).filter((e): e is EventItem => !!e), [slugs, now]);
}

export function useClubsBySlugs(slugs: string[]): Club[] {
  return useMemo(() => slugs.map((s) => catalog.club(s)).filter((c): c is Club => !!c), [slugs]);
}

export const useClubs = () => catalog.clubs();
export const useClub = (slug: string) => catalog.club(slug);
export const useCategories = () => catalog.categories();
