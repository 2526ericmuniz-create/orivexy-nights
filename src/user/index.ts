"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "./local-store";
import { EMPTY_USER_DATA, type UserData, type UserList } from "./types";

/** Almacén activo. Con cuentas de usuario, aquí se elegiría la implementación sincronizada. */
const store = createLocalStore();

export function useUserData(): UserData {
  return useSyncExternalStore(store.subscribe, store.read, () => EMPTY_USER_DATA);
}

export const toggleIn = (list: UserList, slug: string) => store.toggle(list, slug);
export const addHistory = (slug: string) => store.addHistory(slug);
export const clearUserData = () => store.clear();

export type { UserData, UserList } from "./types";
