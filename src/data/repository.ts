import type { Category, Club, EventItem, EventSummary } from "@/domain/types";

/**
 * Contrato de la fuente de datos. Las vistas solo hablan con esta interfaz (a través de los hooks
 * de `data/hooks.ts`), nunca con los datos directamente.
 *
 * Hoy la implementación es `data/demo` (datos ficticios en memoria, por eso los métodos son síncronos).
 * Para conectar una base de datos real basta con escribir otra implementación (por ejemplo `data/supabase`)
 * y elegirla en `data/index.ts`; en ese caso los hooks pasarían a cargar los datos de forma asíncrona
 * sin que las vistas tengan que cambiar.
 */
export interface CatalogRepository {
  /** Nombre de la fuente, para depurar. */
  readonly source: string;

  categories(): Category[];
  category(slug: string): Category | undefined;

  clubs(): Club[];
  club(slug: string): Club | undefined;

  /** Eventos que aún no han terminado, ordenados por hora de inicio. */
  upcomingEvents(now: Date): EventItem[];
  /** Un evento concreto (su próxima fecha). */
  event(slug: string, now: Date): EventItem | undefined;

  /** Slugs para generar las páginas estáticas en la compilación. */
  eventSlugs(): string[];
  clubSlugs(): string[];
  /** Datos mínimos para los metadatos (título, descripción) de la página de un evento. */
  eventSummary(slug: string): EventSummary | undefined;
}
