/** Configuración general de la web: nombre, rutas y recursos estáticos. */

export const SITE = {
  name: "ORIVEXY NIGHTS",
  city: "Barcelona",
  description: "Agenda de discotecas y eventos en Barcelona: qué hay esta noche, por día, estilo y zona, con mapa y favoritos.",
} as const;

/** "/<repositorio>" cuando se publica en github.io/<repositorio>; vacío en local. Lo fija el workflow. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const assetUrl = (path: string) => `${BASE_PATH}${path}`;
export const photoUrl = (file: string) => assetUrl(`/photos/${file}`);

/** Rutas de la web. Usar siempre estas funciones en lugar de escribir las URLs a mano. */
export const routes = {
  home: () => "/",
  agenda: (params?: { q?: string; dia?: string; estilo?: string; zona?: string }) => {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params ?? {})) if (v) qs.set(k, v);
    const s = qs.toString();
    return `/agenda/${s ? `?${s}` : ""}`;
  },
  map: () => "/mapa/",
  clubs: () => "/discotecas/",
  club: (slug: string) => `/discotecas/${slug}/`,
  event: (slug: string) => `/eventos/${slug}/`,
  plans: () => "/mis-planes/",
  legal: (anchor?: string) => `/legal/${anchor ? `#${anchor}` : ""}`,
} as const;
