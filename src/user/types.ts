/** Datos personales de la persona usuaria: guardados, favoritos e historial. */
export interface UserData {
  favEvents: string[];
  savedEvents: string[];
  favClubs: string[];
  /** Slugs de eventos vistos, el más reciente primero. */
  history: string[];
}

export type UserList = "favEvents" | "savedEvents" | "favClubs";

export const EMPTY_USER_DATA: UserData = { favEvents: [], savedEvents: [], favClubs: [], history: [] };

/**
 * Contrato del almacén de datos de usuario. Hoy: `localStorage` (sin cuentas).
 * Con cuentas, otra implementación sincronizaría estos datos con el servidor.
 */
export interface UserStore {
  read(): UserData;
  subscribe(listener: () => void): () => void;
  /** Añade o quita un slug de una lista. Devuelve true si ha quedado añadido. */
  toggle(list: UserList, slug: string): boolean;
  addHistory(slug: string): void;
  clear(): void;
}
