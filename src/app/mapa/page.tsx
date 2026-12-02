import type { Metadata } from "next";
import { MapView } from "@/views/map";

export const metadata: Metadata = { title: "Mapa", description: "Discotecas y eventos de Barcelona en el mapa." };

export default function Page() {
  return <MapView />;
}
