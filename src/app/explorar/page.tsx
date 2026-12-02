import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreView } from "@/views/explore";
import { CardSkeleton } from "@/components/event-card";

export const metadata: Metadata = {
  title: "Explorar eventos",
  description: "Busca eventos y discotecas en Barcelona por fecha, zona, discoteca y estilo musical.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6"><CardSkeleton n={6} /></div>}>
      <ExploreView />
    </Suspense>
  );
}
