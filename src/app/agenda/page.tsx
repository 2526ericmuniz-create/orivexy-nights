import type { Metadata } from "next";
import { Suspense } from "react";
import { AgendaView } from "@/features/agenda/agenda-view";

export const metadata: Metadata = {
  title: "Agenda",
  description: "Todos los eventos de las discotecas de Barcelona de las próximas semanas, por día, estilo y barrio.",
};

export default function Page() {
  // Los filtros se leen de la URL (?estilo=techno…), por eso la vista va dentro de Suspense
  return (
    <Suspense fallback={<div className="mx-auto h-[70vh] max-w-7xl animate-pulse px-4 pt-12 sm:px-6"><div className="h-full rounded-3xl bg-surface" /></div>}>
      <AgendaView />
    </Suspense>
  );
}
