// Locale configuration. Only Spanish ships today; add a locale here plus a dictionary folder to expand.
export const LOCALES = ["es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";
