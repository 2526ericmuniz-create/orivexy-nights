# ORIVEXY NIGHTS

Web para descubrir discotecas y eventos en Barcelona. Versión pública estática, publicada en GitHub Pages, sin inicio de sesión.

> **Demostración:** todas las discotecas, eventos, artistas, direcciones, opiniones, precios y enlaces de entradas son ficticios y se marcan con la etiqueta **DEMO**.

## Qué incluye

- **Inicio**: evento destacado, populares de la semana, destacados, fin de semana, discotecas y recomendaciones según lo que guardas o visitas.
- **Explorar**: buscador (eventos, discotecas, artistas, estilos) y filtros por fecha (hoy, mañana, finde, 7 días, mes o día concreto), zona, discoteca y estilo musical; orden por popularidad.
- **Mapa**: discotecas geolocalizadas (Leaflet + OpenStreetMap), próximo evento de cada una y botón «Cerca de mí». La ubicación se usa solo en el dispositivo.
- **Favoritos**: eventos favoritos, guardados, discotecas favoritas e historial de vistos, guardados en el navegador (`localStorage`). Se pueden borrar.
- **Discotecas y eventos**: ficha completa con edad mínima visible, condiciones de acceso, line-up, entradas (el precio solo se muestra si está marcado como verificado), mapa y opción de compartir.
- Diseño oscuro y responsive, con navegación inferior en móvil.

Las fechas de los eventos de demostración se calculan en el navegador a partir del día actual, así que siempre hay eventos próximos.

## Tecnología

Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS 4, Leaflet, lucide-react.

La arquitectura está explicada en [docs/adr/0001-arquitectura-escalable.md](docs/adr/0001-arquitectura-escalable.md).

```
src/
  app/          rutas: inicio, agenda, mapa, discotecas, mis-planes, discotecas/[slug], eventos/[slug], legal
  config/       nombre de la web, base path y rutas (routes.agenda(), routes.event(slug)…)
  domain/       tipos y reglas del negocio: edad (+16/+18), noches de 06:00 a 06:00, búsqueda
  data/         repository.ts (interfaz), demo/ (datos ficticios), hooks.ts (lo que usan las vistas)
  user/         favoritos, guardados e historial (hoy en localStorage)
  features/     una carpeta por sección: home, agenda, map, clubs, plans, event, club, top, styles…
  components/   piezas de interfaz reutilizables (botones, tarjetas, mapa, navegación, logo)
  lib/utils.ts  fechas en hora de Barcelona y utilidades
scripts/
  flatten-segments.mjs  arreglo post-build para hosting estático
  serve.mjs             servidor estático local para probar out/
.github/workflows/pages.yml  compila y publica en GitHub Pages en cada push a main
```

## Desarrollo local

Requiere Node.js 20 o superior.

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build      # genera la web estática en out/
npm run preview    # sirve out/ en http://localhost:3200
```

## Publicación en GitHub Pages

1. Sube el repositorio a GitHub (rama `main`).
2. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/pages.yml` y publica la web en `https://<usuario>.github.io/<repositorio>/`.

El workflow fija `NEXT_PUBLIC_BASE_PATH` automáticamente según el nombre del repositorio.

## Siguientes pasos (fuera de esta versión)

Cuentas de usuario, red social (seguir amigos), panel de administración y de organizadores, y datos reales verificados requieren un backend (por ejemplo, Supabase).
