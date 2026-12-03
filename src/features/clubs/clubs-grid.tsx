import { ClubCard } from "@/components/event-card";
import type { Club, EventItem } from "@/domain/types";

/** Rejilla de discotecas con el número de eventos próximos de cada una. */
export function ClubsGrid({ clubs, events }: { clubs: Club[]; events: EventItem[] }) {
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {clubs.map((c) => <ClubCard key={c.slug} c={c} upcoming={events.filter((e) => e.club === c.slug).length} />)}
    </div>
  );
}
