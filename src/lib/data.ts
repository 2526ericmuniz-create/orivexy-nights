/**
 * DATOS DE DEMOSTRACIÓN — todo es ficticio.
 * Ninguna discoteca, evento, artista, dirección, precio ni disponibilidad corresponde a un local real.
 * Las fechas se calculan en el navegador a partir del día actual, para que siempre haya eventos próximos.
 */
import { madridDate, madridYmd, slugify } from "./utils";

export interface Category { slug: string; name: string; hue: number; photo: string }

export const CATEGORIES: Category[] = [
  { slug: "techno", name: "Techno", hue: 270, photo: "p04.jpg" },
  { slug: "house", name: "House", hue: 200, photo: "p15.jpg" },
  { slug: "reggaeton", name: "Reggaetón", hue: 20, photo: "p02.jpg" },
  { slug: "hip-hop", name: "Hip Hop", hue: 45, photo: "p06.jpg" },
  { slug: "indie", name: "Indie & Pop", hue: 150, photo: "p16.jpg" },
  { slug: "comercial", name: "Comercial", hue: 330, photo: "p13.jpg" },
  { slug: "electronica", name: "Electrónica", hue: 185, photo: "p09.jpg" },
  { slug: "latino", name: "Latino", hue: 0, photo: "p03.jpg" },
];

export interface Club {
  slug: string;
  name: string;
  district: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  hue: number;
  min_age: number;
  categories: string[];
  description: string;
  access: string;
  website: string;
  instagram: string;
  email: string;
  rating: number;
  reviews: { name: string; rating: number; text: string }[];
  /** Foto ilustrativa (CC0), no es el local. */
  photo: string;
}

const CLUB_PHOTOS = ["p19.jpg", "p15.jpg", "p02.jpg", "p05.jpg", "p16.jpg", "p13.jpg", "p06.jpg", "p14.jpg"];

const RAW_CLUBS = [
  { name: "Nébula", district: "Sant Martí", area: "Poblenou", lat: 41.4008, lng: 2.1975, hue: 275, min: 18, cats: ["techno", "electronica"], vibe: "naves industriales, sistema de sonido envolvente y sesiones largas" },
  { name: "Atrium", district: "Eixample", area: "Dreta de l'Eixample", lat: 41.3935, lng: 2.1655, hue: 205, min: 18, cats: ["house", "electronica"], vibe: "un patio interior cubierto, luz cálida y house elegante" },
  { name: "Marea", district: "Ciutat Vella", area: "Barceloneta", lat: 41.3815, lng: 2.1885, hue: 15, min: 18, cats: ["reggaeton", "latino"], vibe: "terraza frente al mar y ritmos latinos hasta el cierre" },
  { name: "Órbita", district: "Sants-Montjuïc", area: "Poble-sec", lat: 41.3725, lng: 2.1595, hue: 165, min: 18, cats: ["techno", "house"], vibe: "una sala circular con cabina central y visuales 360º" },
  { name: "Lumen", district: "Gràcia", area: "Vila de Gràcia", lat: 41.4025, lng: 2.1565, hue: 48, min: 16, cats: ["indie", "comercial"], vibe: "guitarras, himnos pop y sesiones de tarde para +16" },
  { name: "Vértigo", district: "Sarrià-Sant Gervasi", area: "Sant Gervasi", lat: 41.3995, lng: 2.1395, hue: 335, min: 18, cats: ["comercial", "reggaeton"], vibe: "dos pistas, hits del momento y mucha luz" },
  { name: "Kairós", district: "Les Corts", area: "Les Corts", lat: 41.3845, lng: 2.1315, hue: 255, min: 18, cats: ["hip-hop", "latino"], vibe: "cultura urbana, cyphers en directo y DJs de hip hop" },
  { name: "Faro", district: "Sant Martí", area: "Diagonal Mar", lat: 41.4095, lng: 2.2155, hue: 190, min: 18, cats: ["house", "electronica"], vibe: "open air junto al litoral y atardeceres con house" },
];

const REVIEW_POOL = [
  "Muy buen sonido y ambiente.",
  "Cola larga pero mereció la pena.",
  "Buena selección musical, la pista se llena pronto.",
  "El personal muy amable en la entrada.",
  "Visuales espectaculares, volveré.",
];
const NAMES = ["Laura", "Marc", "Aina", "Pol", "Nora", "Jan", "Clara"];

export const CLUBS: Club[] = RAW_CLUBS.map((c, i) => {
  const name = `${c.name} Demo`;
  return {
    slug: slugify(name),
    name,
    district: c.district,
    area: c.area,
    address: `Dirección de demostración · ${c.area}, Barcelona`,
    lat: c.lat,
    lng: c.lng,
    hue: c.hue,
    min_age: c.min,
    categories: c.cats,
    description:
      `${name} es una discoteca FICTICIA creada para mostrar ORIVEXY NIGHTS: ${c.vibe}, en ${c.area}. ` +
      `Ninguno de estos datos describe un local real.`,
    access:
      c.min < 18
        ? "Sesiones +16 y sesiones +18 según evento. Los menores de 18 deben mostrar DNI y no se sirve alcohol a menores. (Condiciones de demostración)"
        : "Acceso exclusivo para mayores de 18 años con DNI, NIE o pasaporte original. Derecho de admisión reservado. (Condiciones de demostración)",
    website: "https://example.com",
    instagram: slugify(name).replace(/-/g, ""),
    email: `contacto-${slugify(name)}@example.com`,
    rating: 3.8 + ((i * 7) % 12) / 10,
    photo: CLUB_PHOTOS[i % CLUB_PHOTOS.length],
    reviews: [0, 1, 2].map((k) => ({
      name: `${NAMES[(i + k) % NAMES.length]} (demo)`,
      rating: 3 + ((i + k) % 3),
      text: `${REVIEW_POOL[(i + k * 2) % REVIEW_POOL.length]} (Opinión de demostración)`,
    })),
  };
});

const TITLES: Record<string, string[]> = {
  techno: ["Frecuencia 140", "Pulso Industrial", "Hormigón", "Noche Monocroma"],
  house: ["Sunset Grooves", "Casa Abierta", "Deep Hours", "Jardín de Vinilos"],
  reggaeton: ["Perreo Costero", "Fuego Lento", "Marea Alta"],
  "hip-hop": ["Barras & Beats", "Cypher Nocturno", "Boom Bap Club"],
  indie: ["Guitarras de Medianoche", "Indie Kids", "Himnos"],
  comercial: ["Viernes Brillo", "Hits Only", "Confeti"],
  electronica: ["Breaks & Bass", "Señal Analógica", "Modular"],
  latino: ["Salsa Bajo Cero", "Noche Tropical", "Cumbia Club"],
};
const ARTISTS = ["DJ Demo Uno", "Artista Ficticio", "Colectivo Ejemplo", "Selector Prueba", "B2B Demo", "Residente Demo", "Live Set Demo"];

export interface TicketInfo {
  provider: string;
  url: string;
  /** Solo se muestra si price_verified es true. */
  price_min: number | null;
  price_max: number | null;
  price_verified: boolean;
  availability: "unknown" | "available" | "few_left" | "sold_out";
}

/** Plantilla de evento: se repite en un día de la semana; la fecha concreta se calcula en el navegador. */
export interface EventTemplate {
  slug: string;
  title: string;
  club: string;
  category: string;
  weekday: number; // 0 domingo … 6 sábado
  week: number; // semanas a partir de la próxima ocurrencia
  hour: number;
  minute: number;
  durationH: number;
  min_age: number;
  hue: number;
  featured: boolean;
  interest: number; // popularidad simulada (demo)
  lineup: string[];
  description: string;
  video?: string;
  /** Foto ilustrativa (CC0), no corresponde al local ni al evento. */
  photo: string;
  ticket: TicketInfo;
}

const WEEKDAY_TITLES: Record<number, string> = { 0: "Domingo:", 1: "Lunes:", 2: "Martes:", 3: "Miércoles:" };

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const photoUrl = (file: string) => `${BASE}/photos/${file}`;

/** Fotos libres (CC0) agrupadas por ambiente. Créditos en public/photos/credits.json. */
const PHOTO_POOLS: Record<string, string[]> = {
  techno: ["p04", "p05", "p19", "p21", "p12"],
  electronica: ["p09", "p11", "p13", "p21", "p05"],
  house: ["p07", "p15", "p12", "p18", "p14"],
  reggaeton: ["p02", "p01", "p03", "p18"],
  latino: ["p03", "p02", "p18", "p01"],
  "hip-hop": ["p06", "p10", "p20", "p16"],
  indie: ["p16", "p10", "p20", "p14"],
  comercial: ["p13", "p14", "p01", "p20", "p16"],
};
function pickPhoto(cat: string, k: number) {
  const pool = PHOTO_POOLS[cat] ?? PHOTO_POOLS.house;
  // Reparto variado: casi siempre una foto del estilo y, a veces, una del conjunto general
  const all = Object.values(PHOTO_POOLS).flat();
  return `${(k * 7 + 3) % 11 < 7 ? pool[(k * 3) % pool.length] : all[(k * 5) % all.length]}.jpg`;
}

function buildTemplates(): EventTemplate[] {
  const out: EventTemplate[] = [];
  const nights = [4, 5, 6]; // jue, vie, sáb
  let k = 0;
  CLUBS.forEach((club, ci) => {
    // Cada discoteca abre además una noche entre semana (lun, mar, mié o dom)
    const weekNight = [1, 2, 3, 0][ci % 4];
    for (let week = 0; week < 4; week++) {
      const base = club.min_age < 18 ? [5, 6, 0] : nights.filter((_, j) => (ci + j + week) % 3 !== 0);
      const days = [...new Set([...base, weekNight])];
      for (const weekday of days) {
        const isLight = club.min_age < 18 && weekday === 0;
        const midweek = !isLight && [0, 1, 2, 3].includes(weekday);
        const cat = isLight ? "indie" : club.categories[(week + weekday) % club.categories.length];
        const pool = TITLES[cat];
        const title = isLight ? "Sesión Light +16" : midweek ? `${WEEKDAY_TITLES[weekday]} ${pool[(ci + week) % pool.length]}` : pool[(ci + week + weekday) % pool.length];
        const slug = `${slugify(title)}-${club.slug}-${weekday}-${week}`;
        const verified = k % 4 === 0;
        out.push({
          slug,
          title,
          club: club.slug,
          category: cat,
          weekday,
          week,
          hour: isLight ? 18 : midweek ? 23 : 23,
          minute: midweek ? 0 : 30,
          durationH: isLight || midweek ? 4 : 6,
          photo: pickPhoto(cat, k),
          min_age: isLight ? 16 : 18,
          hue: (club.hue + k * 23) % 360,
          featured: k % 6 === 0,
          interest: (k * 37) % 97,
          lineup: [ARTISTS[k % 7], ARTISTS[(k + 2) % 7], ARTISTS[(k + 4) % 7]],
          description: isLight
            ? `Sesión de tarde para mayores de 16 en ${club.name}. Sin alcohol para menores. Evento FICTICIO de demostración.`
            : `${title} en ${club.name}: una noche de ${CATEGORIES.find((c) => c.slug === cat)?.name.toLowerCase()} con sonido envolvente y visuales. ` +
              `Evento FICTICIO de demostración: fecha, cartel y condiciones no son reales.`,
          ticket: {
            provider: "Ticketera demo (ficticia)",
            url: `https://example.com/entradas-demo/${slug}`,
            price_min: verified ? 12 + (k % 3) * 5 : null,
            price_max: verified ? 25 + (k % 3) * 5 : null,
            price_verified: verified,
            availability: verified ? (k % 8 === 0 ? "few_left" : "available") : "unknown",
          },
        });
        k++;
      }
    }
  });
  return out;
}

export const EVENT_TEMPLATES = buildTemplates();

export interface EventItem extends EventTemplate {
  starts_at: Date;
  ends_at: Date;
  clubData: Club;
  categoryData: Category;
}

/** Fecha "de noche" actual en Barcelona: de 06:00 a 06:00. */
function nightBase(now: Date) {
  const shifted = new Date(now.getTime() - 6 * 3600_000);
  const [y, m, d] = madridYmd(shifted).split("-").map(Number);
  return { y, m, d, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}

export function materialize(t: EventTemplate, now: Date): EventItem {
  const base = nightBase(now);
  const delta = ((t.weekday - base.dow + 7) % 7) + t.week * 7;
  const day = new Date(Date.UTC(base.y, base.m - 1, base.d + delta));
  const starts = madridDate(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), t.hour, t.minute);
  return {
    ...t,
    starts_at: starts,
    ends_at: new Date(starts.getTime() + t.durationH * 3600_000),
    clubData: CLUBS.find((c) => c.slug === t.club)!,
    categoryData: CATEGORIES.find((c) => c.slug === t.category)!,
  };
}

export function allEvents(now: Date): EventItem[] {
  return EVENT_TEMPLATES.map((t) => materialize(t, now))
    .filter((e) => e.ends_at > now)
    .sort((a, b) => a.starts_at.getTime() - b.starts_at.getTime());
}

export const getClub = (slug: string) => CLUBS.find((c) => c.slug === slug);
export const getTemplate = (slug: string) => EVENT_TEMPLATES.find((t) => t.slug === slug);
