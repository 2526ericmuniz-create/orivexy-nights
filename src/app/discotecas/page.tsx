import type { Metadata } from "next";
import { Suspense } from "react";
import { ClubsView } from "@/views/clubs";

export const metadata: Metadata = { title: "Discotecas en Barcelona", description: "Todas las discotecas de Barcelona en ORIVEXY NIGHTS." };

export default function Page() {
  return (
    <Suspense>
      <ClubsView />
    </Suspense>
  );
}
