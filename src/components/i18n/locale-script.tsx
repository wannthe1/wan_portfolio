import { locales, localeMeta, LOCALE_STORAGE_KEY } from "@/i18n/config";

const langs = JSON.stringify(Object.fromEntries(locales.map((l) => [l, localeMeta[l].htmlLang])));

/**
 * Runs before first paint: applies the visitor's saved language (default English) so the page
 * never flashes the wrong one. Sets <html data-locale> (read by CSS and `useLocale`) and <html lang>.
 */
const script = `(function(){try{var m=${langs};var s=localStorage.getItem('${LOCALE_STORAGE_KEY}');if(s&&m[s]){var r=document.documentElement;r.setAttribute('data-locale',s);r.lang=m[s];}}catch(e){}})();`;

export function LocaleScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
