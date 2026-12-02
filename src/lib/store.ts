"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Favoritos, guardados e historial: se guardan solo en este navegador (localStorage).
 * No hay cuentas ni se envía nada a ningún servidor.
 */
export interface LocalData {
  favEvents: string[];
  savedEvents: string[];
  favClubs: string[];
  history: string[]; // slugs de eventos vistos, más reciente primero
}

const KEY = "orivexy:v1";
const EMPTY: LocalData = { favEvents: [], savedEvents: [], favClubs: [], history: [] };
const listeners = new Set<() => void>();
let cache: LocalData | null = null;
let cacheRaw: string | null = null;

function read(): LocalData {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    /* almacenamiento bloqueado */
  }
  if (cache && raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function write(next: LocalData) {
  cache = next;
  cacheRaw = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, cacheRaw);
  } catch {
    /* sin persistencia: sigue funcionando en memoria */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => e.key === KEY && l();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLocalData(): LocalData {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

type ListKey = "favEvents" | "savedEvents" | "favClubs";

export function toggleIn(list: ListKey, slug: string): boolean {
  const d = read();
  const has = d[list].includes(slug);
  write({ ...d, [list]: has ? d[list].filter((s) => s !== slug) : [slug, ...d[list]] });
  return !has;
}

export function addHistory(slug: string) {
  const d = read();
  write({ ...d, history: [slug, ...d.history.filter((s) => s !== slug)].slice(0, 30) });
}

export function clearLocal() {
  write(EMPTY);
}

/** Momento de la compilación: el HTML estático se genera con esta fecha y luego se actualiza en el navegador. */
export const BUILD_TIME = new Date(Number(process.env.NEXT_PUBLIC_BUILD_TIME ?? 0) || Date.UTC(2026, 11, 2));

/** Fecha actual: la de compilación en el primer render (coincide con el HTML) y la real tras montar. */
export function useNow(): Date {
  const [now, setNow] = useState<Date>(BUILD_TIME);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}
