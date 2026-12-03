"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ClubsMap, type MapClub } from "@/components/map-loader";
import { fmtEventDate, fmtTime } from "@/lib/utils";
import type { Club, EventItem } from "@/domain/types";

/** Mapa de discotecas. Solo carga Leaflet cuando el mapa está a punto de verse. */
export function ClubsMapPanel({ clubs, events }: { clubs: Club[]; events: EventItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        setVisible(true);
        io.disconnect();
      }
    }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const data = useMemo<MapClub[]>(
    () =>
      clubs.map((c) => {
        const mine = events.filter((e) => e.club === c.slug);
        const next = mine[0];
        return {
          id: c.slug, slug: c.slug, name: c.name, district: c.district, lat: c.lat, lng: c.lng, hue: c.hue,
          min_age: c.min_age, upcoming: mine.length, is_demo: c.is_demo,
          next_event: next ? { title: next.title, slug: next.slug, when: `${fmtEventDate(next.starts_at)} · ${fmtTime(next.starts_at)}` } : null,
        };
      }),
    [clubs, events],
  );

  return <div ref={ref}>{visible ? <ClubsMap clubs={data} /> : <div className="h-[58vh] animate-pulse rounded-3xl bg-surface-2" />}</div>;
}
