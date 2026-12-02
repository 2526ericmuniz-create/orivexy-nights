"use client";

import { useSearchParams } from "next/navigation";
import { allEvents, CATEGORIES, CLUBS, type EventItem } from "@/lib/data";
import { useNow } from "@/lib/store";
import { ExploreFilters } from "@/components/filters";
import { CardSkeleton, ClubCard, EventCard } from "@/components/event-card";
import { EmptyState, PageTitle, SectionHeader } from "@/components/ui";
import { DISTRICTS, madridDate, madridYmd } from "@/lib/utils";

function dayStart(now: Date, offset: number) {
  const shifted = new Date(now.getTime() - 6 * 3600_000 + offset * 86400_000);
  const [y, m, d] = madridYmd(shifted).split("-").map(Number);
  return madridDate(y, m, d, 6);
}

function inRange(e: EventItem, now: Date, when: string | null, fecha: string | null) {
  const t = e.starts_at.getTime();
  if (fecha && /^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    const [y, m, d] = fecha.split("-").map(Number);
    const from = madridDate(y, m, d, 6).getTime();
    return t >= from && t < from + 86400_000;
  }
  switch (when) {
    case "hoy": return t < dayStart(now, 1).getTime();
    case "manana": return t >= dayStart(now, 1).getTime() && t < dayStart(now, 2).getTime();
    case "finde": {
      const [y, m, d] = madridYmd(new Date(now.getTime() - 6 * 3600_000)).split("-").map(Number);
      const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
      const toFri = dow === 0 ? -2 : dow === 6 ? -1 : 5 - dow;
      return t >= dayStart(now, toFri).getTime() && t < dayStart(now, toFri + 3).getTime();
    }
    case "semana": return t < dayStart(now, 8).getTime();
    case "mes": return t < dayStart(now, 31).getTime();
    default: return true;
  }
}

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function ExploreView() {
  const sp = useSearchParams();
  const now = useNow();
  const q = norm(sp.get("q") ?? "").trim();
  const zona = sp.get("zona");
  const club = sp.get("club");
  const cat = sp.get("cat");

  let events = now ? allEvents(now) : [];
  events = events.filter(
    (e) =>
      inRange(e, now!, sp.get("cuando"), sp.get("fecha")) &&
      (!zona || e.clubData.district === zona) &&
      (!club || e.club === club) &&
      (!cat || e.category === cat) &&
      (!q || norm([e.title, e.clubData.name, e.clubData.district, e.categoryData.name, ...e.lineup].join(" ")).includes(q)),
  );
  if (sp.get("orden") === "popular") events = [...events].sort((a, b) => b.interest - a.interest);
  const clubs = q ? CLUBS.filter((c) => norm(`${c.name} ${c.district} ${c.area}`).includes(q)) : [];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <PageTitle title="Explorar" subtitle="Encuentra tu próxima noche en Barcelona" />
      <ExploreFilters
        autoFocus={sp.get("foco") === "1"}
        districts={[...DISTRICTS]}
        clubs={CLUBS.map((c) => ({ value: c.slug, label: c.name }))}
        categories={CATEGORIES.map((c) => ({ value: c.slug, label: c.name }))}
      />
      {clubs.length > 0 && (
        <section className="mt-8">
          <SectionHeader title="Discotecas" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{clubs.map((c) => <ClubCard key={c.slug} c={c} />)}</div>
        </section>
      )}
      <section className="mt-8">
        {!now ? (
          <CardSkeleton n={6} />
        ) : (
          <>
            <p className="mb-4 text-sm text-muted" aria-live="polite">{events.length} {events.length === 1 ? "evento" : "eventos"}</p>
            {events.length ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((e, i) => (
                  <div key={e.slug} className="animate-rise" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                    <EventCard e={e} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState title="Sin resultados" text="Prueba con otras fechas, otra zona o quita algún filtro." />
            )}
          </>
        )}
      </section>
    </div>
  );
}
