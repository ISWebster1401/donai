// Dictionary access. Components import `t` today; when more locales exist, swap to getDictionary(locale).
import { DEFAULT_LOCALE, type Locale } from "./config";
import { es } from "./es";

export type Dictionary = typeof es;

const DICTIONARIES: Record<Locale, Dictionary> = { es };

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return DICTIONARIES[locale];
}

export const t = getDictionary();
export { DEFAULT_LOCALE, type Locale } from "./config";
