/**
 * Tipos del dominio. No dependen de dónde vienen los datos (demo, Supabase…):
 * cualquier fuente de datos debe devolver objetos con esta forma.
 */

export interface Category {
  slug: string;
  name: string;
  hue: number;
  /** Foto ilustrativa del estilo (nombre de archivo en /public/photos). */
  photo: string;
}

export interface Review {
  name: string;
  rating: number;
  text: string;
}

export interface Club {
  slug: string;
  name: string;
  district: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  hue: number;
  /** Edad mínima general del local. Cada evento puede tener la suya. */
  min_age: number;
  categories: string[];
  description: string;
  access: string;
  website: string;
  instagram: string;
  email: string;
  rating: number;
  reviews: Review[];
  photo: string;
  /** true si los datos son ficticios de demostración. */
  is_demo: boolean;
}

export type Availability = "unknown" | "available" | "few_left" | "sold_out";

export interface TicketInfo {
  provider: string;
  url: string;
  /** Solo se muestra si price_verified es true. */
  price_min: number | null;
  price_max: number | null;
  price_verified: boolean;
  availability: Availability;
}

export interface EventItem {
  slug: string;
  title: string;
  club: string;
  category: string;
  starts_at: Date;
  ends_at: Date;
  min_age: number;
  hue: number;
  featured: boolean;
  /** Popularidad (0–100). En la demo es simulada. */
  interest: number;
  lineup: string[];
  description: string;
  photo: string;
  ticket: TicketInfo;
  clubData: Club;
  categoryData: Category;
  is_demo: boolean;
}

/** Datos mínimos de un evento para generar metadatos y rutas estáticas. */
export interface EventSummary {
  slug: string;
  title: string;
  clubName: string;
  district: string;
  min_age: number;
}
