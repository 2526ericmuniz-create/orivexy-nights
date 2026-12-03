import type { Metadata } from "next";
import { ClubsPage } from "@/features/clubs/clubs-page";

export const metadata: Metadata = { title: "Discotecas", description: "Discotecas de Barcelona: ambiente, edad de acceso y próximas fechas." };

export default function Page() {
  return <ClubsPage />;
}
