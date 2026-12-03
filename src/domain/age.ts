/**
 * Reglas de edad. Es la regla más importante del negocio (Decreto 112/2010, art. 53):
 * todo lo relacionado con la edad se decide aquí y en ningún otro sitio.
 */

/** Edad mínima para usar la app. */
export const MIN_APP_AGE = 16;
/** Mayoría de edad: alcohol y eventos +18. */
export const ADULT_AGE = 18;

export const isAdultOnly = (minAge: number) => minAge >= ADULT_AGE;

export const ageLabel = (minAge: number) => `+${minAge}`;

export const ageTitle = (minAge: number) => `Acceso solo para mayores de ${minAge} años`;

/** ¿Puede entrar una persona de `userAge` años? Sin edad conocida no se filtra (no hay cuentas todavía). */
export const canAttend = (minAge: number, userAge: number | null) => userAge == null || userAge >= minAge;

/**
 * Lo que puede ver un perfil. Con cuentas, un perfil de 16–17 años no verá eventos +18.
 * Mientras no haya cuentas (`userAge` = null) se muestra todo con la edad mínima siempre visible.
 */
export function visibleForAge<T extends { min_age: number }>(items: T[], userAge: number | null): T[] {
  return userAge == null ? items : items.filter((i) => canAttend(i.min_age, userAge));
}

/** Condiciones de acceso por defecto según la edad mínima del local. */
export function defaultAccessText(minAge: number) {
  return isAdultOnly(minAge)
    ? "Acceso exclusivo para mayores de 18 años con DNI, NIE o pasaporte original. Derecho de admisión reservado."
    : "Sesiones +16 y sesiones +18 según evento. Los menores de 18 deben mostrar DNI y no se sirve alcohol a menores.";
}
