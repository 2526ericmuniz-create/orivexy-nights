import type { Metadata } from "next";
import { MapPage } from "@/features/map/map-page";

export const metadata: Metadata = { title: "Mapa", description: "Mapa de las discotecas de Barcelona y sus próximos eventos." };

export default function Page() {
  return <MapPage />;
}
