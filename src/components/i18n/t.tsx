import { locales, localeMeta, type L } from "@/i18n/config";

/**
 * A translated string. Renders one <span> per language; CSS in globals.css shows only the one that
 * matches <html data-locale>, so the switch is instant and there is no flash before hydration.
 * Works in Server and Client Components. For attributes (aria-label, placeholder) use `useLocale`.
 */
export function T({ v }: { v: L }) {
  return (
    <>
      {locales.map((l) => (
        <span key={l} lang={localeMeta[l].htmlLang} className={`i18n i18n-${l}`}>
          {v[l]}
        </span>
      ))}
    </>
  );
}
