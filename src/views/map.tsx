"use client";

import { allEvents, CLUBS } from "@/lib/data";
import { useNow } from "@/lib/store";
import { ClubsMap, type MapClub } from "@/components/map-loader";
import { PageTitle } from "@/components/ui";
import { fmtEventDate, fmtTime } from "@/lib/utils";
import { useMemo } from "react";

export function MapView() {
  const now = useNow();
  const day = now ? Math.floor(now.getTime() / 3600_000) : 0;
  const data = useMemo<MapClub[] | null>(() => {
    if (!now) return null;
    const events = allEvents(now);
    return CLUBS.map((c) => {
      const mine = events.filter((e) => e.club === c.slug);
      const next = mine[0];
      return {
        id: c.slug, slug: c.slug, name: c.name, district: c.district, lat: c.lat, lng: c.lng, hue: c.hue,
        min_age: c.min_age, upcoming: mine.length, is_demo: true,
        next_event: next ? { title: next.title, slug: next.slug, when: `${fmtEventDate(next.starts_at)} · ${fmtTime(next.starts_at)}` } : null,
      };
    });
    // Se recalcula como mucho una vez por hora para no reconstruir el mapa
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day]);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <PageTitle title="Mapa" subtitle={`${CLUBS.length} discotecas en Barcelona · el número indica eventos próximos`} />
      {data ? <ClubsMap clubs={data} /> : <div className="h-[58vh] animate-pulse rounded-3xl bg-surface-2" />}
    </div>
  );
}
