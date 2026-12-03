import { EMPTY_USER_DATA, type UserData, type UserStore } from "./types";

/**
 * Implementación con `localStorage`: los datos se quedan solo en este navegador
 * y no se envían a ningún servidor.
 */
const KEY = "orivexy:v1";
const HISTORY_MAX = 30;

export function createLocalStore(): UserStore {
  const listeners = new Set<() => void>();
  let cache: UserData | null = null;
  let cacheRaw: string | null = null;

  function read(): UserData {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(KEY);
    } catch {
      /* almacenamiento bloqueado */
    }
    if (cache && raw === cacheRaw) return cache;
    cacheRaw = raw;
    try {
      cache = raw ? { ...EMPTY_USER_DATA, ...JSON.parse(raw) } : EMPTY_USER_DATA;
    } catch {
      cache = EMPTY_USER_DATA;
    }
    return cache!;
  }

  function write(next: UserData) {
    cache = next;
    cacheRaw = JSON.stringify(next);
    try {
      localStorage.setItem(KEY, cacheRaw);
    } catch {
      /* sin persistencia: sigue funcionando en memoria */
    }
    listeners.forEach((l) => l());
  }

  return {
    read,
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => e.key === KEY && listener();
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    toggle(list, slug) {
      const d = read();
      const has = d[list].includes(slug);
      write({ ...d, [list]: has ? d[list].filter((s) => s !== slug) : [slug, ...d[list]] });
      return !has;
    },
    addHistory(slug) {
      const d = read();
      write({ ...d, history: [slug, ...d.history.filter((s) => s !== slug)].slice(0, HISTORY_MAX) });
    },
    clear() {
      write(EMPTY_USER_DATA);
    },
  };
}
