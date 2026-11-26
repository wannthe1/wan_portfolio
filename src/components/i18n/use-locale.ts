"use client";

import { useSyncExternalStore } from "react";
import { defaultLocale, isLocale, LOCALE_STORAGE_KEY, localeMeta, type L, type Locale } from "@/i18n/config";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-locale"] });
  return () => observer.disconnect();
}

const getSnapshot = (): Locale => {
  const value = document.documentElement.dataset.locale;
  return isLocale(value) ? value : defaultLocale;
};
const getServerSnapshot = (): Locale => defaultLocale;

/** The active language, for strings that can't use <T> (aria-labels, placeholders, titles). */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Returns a picker for the active language: `const t = useT(); t(ui.close)`. */
export function useT() {
  const locale = useLocale();
  return (v: L) => v[locale];
}

export function setLocale(locale: Locale) {
  const root = document.documentElement;
  root.dataset.locale = locale;
  root.lang = localeMeta[locale].htmlLang;
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {}
}
