/**
 * Site languages. The home page switches language in place (no separate URLs): every translated
 * string is rendered once per language and CSS shows the one matching <html data-locale>.
 * Case-study pages stay in English.
 */
export const locales = ["en", "my", "zh", "th"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** One string in every language. */
export type L = Record<Locale, string>;

export const localeMeta: Record<Locale, { name: string; htmlLang: string }> = {
  en: { name: "English", htmlLang: "en" },
  my: { name: "မြန်မာ", htmlLang: "my" },
  zh: { name: "中文", htmlLang: "zh-Hans" },
  th: { name: "ไทย", htmlLang: "th" },
};

export const LOCALE_STORAGE_KEY = "locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
