"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type * as L from "leaflet";
import { Crosshair, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const BCN: [number, number] = [41.3925, 2.17];
const TILE = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

function pin(L: typeof import("leaflet"), hue: number, label?: string | number, active?: boolean) {
  return L.divIcon({
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    html: `<div style="width:36px;height:36px;border-radius:999px;display:flex;align-items:center;justify-content:center;
      background:radial-gradient(circle at 30% 30%, hsl(${hue} 95% 65%), hsl(${hue} 85% 40%));
      box-shadow:0 0 0 ${active ? 6 : 4}px hsl(${hue} 90% 60% / ${active ? 0.45 : 0.22}), 0 10px 24px rgb(0 0 0 / .5);
      color:white;font:700 12px/1 system-ui;border:2px solid rgb(255 255 255 / .85)">${label ?? ""}</div>`,
  });
}

export function MiniMap({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: L.Map | undefined;
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      if (cancelled || !el.current) return;
      map = L.map(el.current, { zoomControl: false, attributionControl: true, scrollWheelZoom: false, dragging: false }).setView([lat, lng], 15);
      L.tileLayer(TILE, { attribution: ATTR, maxZoom: 19 }).addTo(map);
      L.marker([lat, lng], { icon: pin(L, 330), title: label }).addTo(map);
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [lat, lng, label]);
  return <div ref={el} className="h-48 w-full" role="img" aria-label={`Mapa de ${label}`} />;
}

export interface MapClub {
  id: string;
  slug: string;
  name: string;
  district: string;
  lat: number;
  lng: number;
  hue: number;
  min_age: number;
  upcoming: number;
  is_demo: boolean;
  next_event?: { title: string; slug: string; when: string } | null;
}

export function ClubsMap({ clubs }: { clubs: MapClub[] }) {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markers = useRef<Record<string, L.Marker>>({});
  const libRef = useRef<typeof import("leaflet") | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [geoMsg, setGeoMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      libRef.current = L;
      if (cancelled || !el.current) return;
      const map = L.map(el.current, { zoomControl: true, attributionControl: true }).setView(BCN, 13);
      mapRef.current = map;
      L.tileLayer(TILE, { attribution: ATTR, maxZoom: 19 }).addTo(map);
      for (const c of clubs) {
        const m = L.marker([c.lat, c.lng], { icon: pin(L, c.hue, c.upcoming || ""), title: c.name, riseOnHover: true }).addTo(map);
        const next = c.next_event
          ? `<a href="${BASE}/eventos/${c.next_event.slug}/" style="display:block;margin-top:8px;padding:8px 10px;border-radius:10px;background:rgb(255 255 255 / .06);color:#f5f4f8;text-decoration:none">
              <span style="display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#ff3d81;font-weight:700">${escapeHtml(c.next_event.when)}</span>
              <span style="font-weight:600;font-size:13px">${escapeHtml(c.next_event.title)}</span></a>`
          : `<p style="margin:8px 0 0;color:#9b99a8;font-size:12px">Sin eventos próximos</p>`;
        m.bindPopup(
          `<div style="min-width:200px">
            <a href="${BASE}/discotecas/${c.slug}/" style="color:#f5f4f8;font-weight:700;font-size:15px;text-decoration:none">${escapeHtml(c.name)}</a>
            <p style="margin:2px 0 0;color:#9b99a8;font-size:12px">${escapeHtml(c.district)} · +${c.min_age}${c.is_demo ? " · DEMO" : ""}</p>
            ${next}
          </div>`,
        );
        m.on("click", () => setActive(c.id));
        markers.current[c.id] = m;
      }
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markers.current = {};
    };
  }, [clubs]);

  const focus = (c: MapClub) => {
    setActive(c.id);
    mapRef.current?.flyTo([c.lat, c.lng], 16, { duration: 0.8 });
    markers.current[c.id]?.openPopup();
  };

  const locate = () => {
    if (!navigator.geolocation) return setGeoMsg("Tu navegador no permite geolocalización.");
    setGeoMsg("Buscando tu ubicación…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const L = libRef.current;
        if (!L || !mapRef.current) return;
        const ll: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        L.circleMarker(ll, { radius: 8, color: "#fff", weight: 2, fillColor: "#8b5cf6", fillOpacity: 1 }).addTo(mapRef.current);
        mapRef.current.flyTo(ll, 14);
        setGeoMsg("Tu ubicación solo se usa en tu dispositivo y no se guarda ni se comparte.");
      },
      () => setGeoMsg("No se ha podido obtener tu ubicación."),
      { timeout: 10000 },
    );
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
      <div className="relative overflow-hidden rounded-3xl border border-line">
        <div ref={el} className="h-[58vh] min-h-[380px] w-full lg:h-[72vh]" />
        <button
          type="button"
          onClick={locate}
          className="absolute bottom-4 right-4 z-[500] inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-2/90 px-4 py-2.5 text-sm font-medium backdrop-blur-md hover:bg-surface-3"
        >
          <Crosshair className="h-4 w-4" /> Cerca de mí
        </button>
        {geoMsg && <p className="absolute bottom-16 right-4 z-[500] max-w-xs rounded-xl bg-surface-2/95 px-3 py-2 text-xs text-muted">{geoMsg}</p>}
      </div>
      <ul className="no-scrollbar space-y-2 lg:max-h-[72vh] lg:overflow-y-auto">
        {clubs.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => focus(c)}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition",
                active === c.id ? "border-accent/50 bg-accent-soft" : "border-line bg-surface hover:border-line-strong",
              )}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: `hsl(${c.hue} 80% 50% / .2)` }}>
                <MapPin className="h-5 w-5" style={{ color: `hsl(${c.hue} 90% 65%)` }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{c.name}</span>
                <span className="block truncate text-xs text-muted">
                  {c.district} · {c.upcoming} {c.upcoming === 1 ? "evento" : "eventos"} · +{c.min_age}
                </span>
              </span>
            </button>
            {active === c.id && (
              <div className="mt-2 flex gap-2 px-1">
                <Link href={`/discotecas/${c.slug}/`} className="text-sm text-accent hover:underline">Ver discoteca →</Link>
                {c.next_event && (
                  <Link href={`/eventos/${c.next_event.slug}/`} className="text-sm text-muted hover:text-text">Próximo evento →</Link>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
}
