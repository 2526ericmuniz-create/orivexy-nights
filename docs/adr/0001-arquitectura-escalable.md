# ADR-0001: Arquitectura para que ORIVEXY NIGHTS pueda crecer

**Estado:** Aceptado · fase 1 hecha (3 de diciembre de 2026). Por ahora sin base de datos ni Vercel.
**Fecha:** 3 de diciembre de 2026
**Deciden:** Eric Muñiz y Lucas Quiroga

## Contexto

Hoy la web es un prototipo estático (Next.js 16 con `output: "export"`) publicado en GitHub Pages:

- **Los datos están escritos en el código** (`src/lib/data.ts`) y las vistas los importan directamente (`allEvents`, `getClub`, `CLUBS`…). Cambiar a datos reales obligaría a tocar todas las vistas.
- **`src/views/home.tsx` hace casi todo** (≈27 KB, 9 secciones: hoy, agenda, top 10, estilos, mapa, discotecas, mis planes, guía y preguntas).
- **`/explorar`, `/mapa`, `/discotecas` y `/favoritos` no son páginas reales**: redirigen a anclas de la portada. Eso limita el SEO y complica crecer cada sección.
- **Favoritos e historial solo en `localStorage`** (`src/lib/store.ts`), sin capa intermedia: no se pueden sincronizar con una cuenta.
- **La regla de edad (+16 / +18) está repartida** por varias vistas, y es la regla más importante del negocio (Decreto 112/2010).

Lo que viene según el plan de empresa: cuentas de usuario, panel para que los locales publiquen sus fiestas, base de datos real con 10–15 discotecas y estadísticas para los locales.

## Decisión

Reorganizar el código en **capas**, sin cambiar lo que ve el usuario, para que el día que llegue la base de datos real solo haya que cambiar una pieza:

```
src/
  app/                 rutas (páginas reales, no redirecciones)
  domain/              tipos (Club, Event, Category) y reglas: edad, fechas de la noche
  data/
    repository.ts      interfaz: listEvents, getEvent, listClubs, getClub, listCategories
    demo/              implementación actual con datos ficticios (lo que hoy es lib/data.ts)
    index.ts           elige la implementación (hoy: demo; mañana: supabase)
  user/
    user-store.ts      interfaz de favoritos/guardados/historial
    local-store.ts     implementación actual con localStorage
  features/            una carpeta por sección: agenda, tonight, top, styles, map,
                       clubs, plans, guide, faq, event, club
  components/          piezas de interfaz genéricas (botones, tarjetas, badges…)
  config/site.ts       nombre, base path, textos legales
```

Reglas:

1. **Las vistas no importan datos directamente**; usan hooks (`useEvents`, `useClub`…) que llaman al repositorio.
2. **La edad se decide en un solo sitio** (`domain/age.ts`): qué eventos puede ver un perfil de 16–17 años y qué etiqueta se muestra.
3. **Cada sección es una página real** (`/agenda`, `/mapa`, `/discotecas`, `/mis-planes`) que reutiliza el componente de su feature; la portada muestra un resumen de cada una.

## Opciones consideradas

### Opción A: Web estática + Supabase desde el navegador (recomendada para la fase siguiente)
| Dimensión | Valoración |
|---|---|
| Complejidad | Baja |
| Coste | 0 € (GitHub Pages + plan gratuito de Supabase) |
| Escalabilidad | Suficiente para el piloto (10–15 locales, miles de usuarios) |
| Experiencia del equipo | Alta: Eric ya trabaja con Supabase y PostgreSQL |

**A favor:** se mantiene el hosting gratis; Supabase da base de datos, cuentas y permisos por fila (RLS) para que cada local solo edite lo suyo.
**En contra:** sin servidor propio, todo pasa por las reglas RLS; el SEO de las fiestas nuevas depende de volver a compilar.

### Opción B: Next.js con servidor (Vercel) + Supabase
| Dimensión | Valoración |
|---|---|
| Complejidad | Media |
| Coste | 0 € al principio; de pago si crece |
| Escalabilidad | Alta |
| Experiencia del equipo | Media |

**A favor:** páginas generadas al momento (SEO de fiestas nuevas), lógica privada en el servidor, panel más seguro.
**En contra:** hay que dejar GitHub Pages y aprender Server Actions de Next 16.

### Opción C: Backend propio (API + base de datos)
**A favor:** control total. **En contra:** demasiado trabajo para dos personas en esta fase. Descartada.

## Análisis

Con la reorganización en capas, pasar de A a B no obliga a rehacer las vistas: solo cambia la implementación del repositorio y dónde se ejecuta. Por eso hacemos **primero las capas** (sin coste ni riesgo), **después A** para el piloto con locales reales y **B** cuando haya tráfico o lo pida el SEO.

## Consecuencias

- Más fácil: conectar datos reales, añadir el panel de locales, probar la regla de edad y trabajar los dos a la vez en features distintas.
- Más difícil: hay más archivos y carpetas que entender al principio.
- A revisar: cuándo pasar a la opción B (indicador: fiestas nuevas que tardan en aparecer o necesidad de lógica privada).

## Plan

**Fase 1: reorganización (hecha)**
1. [x] `domain/`: tipos (`types.ts`), edad (`age.ts`), noches (`night.ts`) y búsqueda (`search.ts`).
2. [x] `data/repository.ts` (interfaz `CatalogRepository`) y datos de demostración en `data/demo/`.
3. [x] Hooks en `data/hooks.ts` (`useUpcomingEvents`, `useEvent`, `useClub`…); ninguna vista importa los datos directamente.
4. [x] `user/` con la interfaz `UserStore` y la implementación con localStorage.
5. [x] `views/home.tsx` dividido en `features/*` (home, tonight, agenda, top, styles, map, clubs, plans, guide, faq, event, club).
6. [x] Páginas reales `/agenda` (filtros en la URL: `?q=&dia=&estilo=&zona=`), `/mapa`, `/discotecas` y `/mis-planes`; `/explorar` y `/favoritos` redirigen.
7. [x] Rutas centralizadas en `config/site.ts` (`routes.agenda()`, `routes.event(slug)`…).
8. [x] Nueva identidad visual: fondo blanco, morado de marca (`#6d28d9`) y verde tropical (`#12d18e`); logo con símbolo de luna; tipografías Outfit e Inter.

**Fase 2: datos reales (opción A)**
8. [ ] Esquema en Supabase: `clubs`, `events`, `categories`, `profiles`, `favorites`, `club_members`, con RLS.
9. [ ] `data/supabase/` que cumpla la misma interfaz.
10. [ ] Cuentas (correo) con fecha de nacimiento y el filtro +18.
11. [ ] Panel `/panel` para que los locales publiquen y editen sus fiestas.

**Fase 3: cuando haga falta**
12. [ ] Pasar a la opción B (Vercel) y añadir estadísticas para los locales.
