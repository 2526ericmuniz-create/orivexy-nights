"use client";

import { useEffect, useState } from "react";
import { Bookmark, CalendarPlus, Heart, Share2 } from "lucide-react";
import { toggleIn, useUserData } from "@/user";
import { buttonClass } from "./ui";
import { cn } from "@/lib/utils";

function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2400);
    return () => clearTimeout(t);
  }, [msg]);
  const node = msg ? (
    <div role="status" className="animate-rise fixed inset-x-0 bottom-24 z-[60] mx-auto w-fit max-w-[90vw] rounded-full bg-text px-5 py-2.5 text-sm font-medium text-white shadow-lg lg:bottom-8">
      {msg}
    </div>
  ) : null;
  return { show: setMsg, node };
}

/** Favorito / guardar un evento (se guarda solo en este navegador). */
export function EventFavoriteButton({ slug, kind, compact, className }: { slug: string; kind: "favorite" | "saved"; compact?: boolean; className?: string }) {
  const data = useUserData();
  const list = kind === "favorite" ? "favEvents" : "savedEvents";
  const active = data[list].includes(slug);
  const toast = useToast();
  const Icon = kind === "favorite" ? Heart : Bookmark;
  const label = kind === "favorite" ? (active ? "En favoritos" : "Favorito") : active ? "Guardado" : "Guardar";
  return (
    <>
      <button
        type="button"
        aria-pressed={active}
        aria-label={label}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const on = toggleIn(list, slug);
          toast.show(on ? (kind === "favorite" ? "Añadido a favoritos" : "Evento guardado") : "Eliminado");
        }}
        className={cn(
          compact
            ? "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-text shadow-sm backdrop-blur transition-colors hover:bg-white hover:text-accent"
            : buttonClass(active ? "secondary" : "outline", "md"),
          active && compact && "bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent",
          className,
        )}
      >
        <Icon className={cn("h-4 w-4 transition", active && (compact ? "fill-white" : "fill-accent text-accent"))} />
        {!compact && <span>{label}</span>}
      </button>
      {toast.node}
    </>
  );
}

export function ClubFavoriteButton({ slug }: { slug: string }) {
  const data = useUserData();
  const active = data.favClubs.includes(slug);
  const toast = useToast();
  return (
    <>
      <button
        type="button"
        aria-pressed={active}
        onClick={() => toast.show(toggleIn("favClubs", slug) ? "Discoteca guardada en favoritos" : "Eliminada de favoritos")}
        className={buttonClass(active ? "secondary" : "outline", "md")}
      >
        <Heart className={cn("h-4 w-4", active && "fill-accent text-accent")} />
        {active ? "En favoritos" : "Favorita"}
      </button>
      {toast.node}
    </>
  );
}

/** Descarga un archivo .ics para añadir el evento al calendario (Google, Apple, Outlook). */
export function CalendarButton({ title, start, end, location, description, slug }: { title: string; start: Date; end: Date; location: string; description: string; slug: string }) {
  const toast = useToast();
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s: string) => s.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
  return (
    <>
      <button
        type="button"
        className={buttonClass("outline", "md")}
        onClick={() => {
          const ics = [
            "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ORIVEXY NIGHTS//ES", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
            `UID:${slug}-${stamp(start)}@orivexy-nights`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
            `SUMMARY:${esc(title)}`, `LOCATION:${esc(location)}`, `DESCRIPTION:${esc(`${description}\n${location}\n${window.location.href}`)}`,
            "END:VEVENT", "END:VCALENDAR",
          ].join("\r\n");
          const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
          const a = document.createElement("a");
          a.href = url;
          a.download = `${slug}.ics`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          toast.show("Evento descargado para tu calendario");
        }}
      >
        <CalendarPlus className="h-4 w-4" />
        Calendario
      </button>
      {toast.node}
    </>
  );
}

export function ShareButton({ title, text, className }: { title: string; text?: string; className?: string }) {
  const toast = useToast();
  return (
    <>
      <button
        type="button"
        className={cn(buttonClass("outline", "md"), className)}
        onClick={async () => {
          const url = location.href;
          if (navigator.share) {
            try {
              await navigator.share({ title, text, url });
            } catch {
              /* cancelado */
            }
            return;
          }
          try {
            await navigator.clipboard.writeText(url);
            toast.show("Enlace copiado");
          } catch {
            toast.show(url);
          }
        }}
      >
        <Share2 className="h-4 w-4" />
        Compartir
      </button>
      {toast.node}
    </>
  );
}
