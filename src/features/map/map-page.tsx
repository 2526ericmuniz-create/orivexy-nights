"use client";

import { PageShell, Section } from "@/components/section";
import { useClubs, useNow, useUpcomingEvents } from "@/data/hooks";
import { ClubsMapPanel } from "./map-view";

export function MapPage() {
  const now = useNow();
  const events = useUpcomingEvents(now);
  const clubs = useClubs();
  return (
    <PageShell>
      <Section page id="mapa" title="Mapa" intro="Dónde está cada club. El número indica sus eventos próximos. Pulsa «Cerca de mí» para centrar el mapa en tu posición.">
        <ClubsMapPanel clubs={clubs} events={events} />
      </Section>
    </PageShell>
  );
}
