import type { Metadata } from "next";
import { FavoritesView } from "@/views/favorites";

export const metadata: Metadata = { title: "Favoritos", robots: { index: false } };

export default function Page() {
  return <FavoritesView />;
}
