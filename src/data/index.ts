import type { CatalogRepository } from "./repository";
import { demoRepository } from "./demo";

/**
 * Fuente de datos activa. Para pasar a datos reales, cambiar esta línea por otra implementación
 * de `CatalogRepository` (por ejemplo `supabaseRepository`). Ninguna vista importa los datos directamente.
 */
export const catalog: CatalogRepository = demoRepository;

export type { CatalogRepository } from "./repository";
