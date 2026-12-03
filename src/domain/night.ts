import { fmtDate, madridYmd } from "@/lib/utils";

/**
 * La "noche" va de 06:00 a 06:00 en Barcelona: un evento que empieza el sábado a la 01:00
 * pertenece a la noche del viernes.
 */
export const NIGHT_START_HOUR = 6;
const SHIFT_MS = NIGHT_START_HOUR * 3600_000;
const DAY_MS = 86400_000;

/** Fecha "YYYY-MM-DD" de la noche a la que pertenece un momento. */
export const nightYmd = (d: Date) => madridYmd(new Date(d.getTime() - SHIFT_MS));

/** "YYYY-MM-DD" de la noche que hay `k` días después de `now`. */
export const nightYmdIn = (now: Date, k: number) => madridYmd(new Date(now.getTime() - SHIFT_MS + k * DAY_MS));

/** Día de la semana (0 domingo … 6 sábado) de una fecha "YYYY-MM-DD". */
export const weekdayOf = (ymd: string) => new Date(`${ymd}T12:00:00Z`).getUTCDay();

/** Próxima noche de fin de semana (viernes, sábado o domingo), empezando por hoy. */
export function nextWeekendNight(now: Date): string | null {
  for (let k = 0; k < 7; k++) {
    const ymd = nightYmdIn(now, k);
    const dow = weekdayOf(ymd);
    if (dow === 5 || dow === 6 || dow === 0) return ymd;
  }
  return null;
}

/** Las próximas `n` noches, con etiqueta corta para el selector de días. */
export function upcomingNights(now: Date, n = 14) {
  return Array.from({ length: n }, (_, k) => {
    const ymd = nightYmdIn(now, k);
    const [y, m, d] = ymd.split("-").map(Number);
    const wd = k === 0 ? "Hoy" : k === 1 ? "Mañ." : new Intl.DateTimeFormat("es-ES", { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d, 12)));
    return { ymd, wd, day: String(d) };
  });
}

/** Agrupa eventos por noche, manteniendo el orden. */
export function groupByNight<T extends { starts_at: Date }>(items: T[]) {
  const groups: { ymd: string; label: string; items: T[] }[] = [];
  for (const it of items) {
    const ymd = nightYmd(it.starts_at);
    let g = groups.find((x) => x.ymd === ymd);
    if (!g) {
      g = { ymd, label: fmtDate(`${ymd}T12:00:00Z`, { weekday: "long", day: "numeric", month: "long" }), items: [] };
      groups.push(g);
    }
    g.items.push(it);
  }
  return groups;
}

/** "En curso", "En 2 h 15 min" o null si falta más de 12 h. */
export function liveLabel(e: { starts_at: Date; ends_at: Date }, now: Date): { text: string; live: boolean } | null {
  const t = now.getTime();
  if (t >= e.starts_at.getTime() && t < e.ends_at.getTime()) return { text: "En curso", live: true };
  const diff = e.starts_at.getTime() - t;
  if (diff <= 0 || diff > 12 * 3600_000) return null;
  const h = Math.floor(diff / 3600_000);
  const m = Math.floor((diff % 3600_000) / 60_000);
  return { text: `En ${h ? `${h} h ` : ""}${m} min`, live: false };
}
