"use client";

import { Check } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { locales, localeMeta } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Flag } from "./flags";
import { setLocale, useLocale, useT } from "./use-locale";

/** Flag button next to the theme toggle; opens a small menu of the four languages. */
export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useT();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`${t(ui.changeLanguage)} (${localeMeta[locale].name})`}
        title={t(ui.changeLanguage)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className="inline-flex size-9 items-center justify-center rounded-full border border-border transition-colors hover:border-border-strong"
      >
        {/* One flag per language, toggled by the same CSS as <T>, so the right flag shows before hydration. */}
        {locales.map((l) => (
          <span key={l} className={`i18n i18n-${l}`}>
            <Flag locale={l} className="size-5 align-middle" />
          </span>
        ))}
      </button>

      {open && (
        <ul
          id={menuId}
          role="menu"
          aria-label={t(ui.changeLanguage)}
          className="absolute top-full right-0 z-50 mt-2 w-44 rounded-2xl border border-border bg-bg-elevated p-1.5 text-fg shadow-soft"
        >
          {locales.map((l) => (
            <li key={l} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={l === locale}
                lang={localeMeta[l].htmlLang}
                onClick={() => {
                  setLocale(l);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-bg-muted ${
                  l === locale ? "font-semibold" : "text-fg-muted"
                }`}
              >
                <Flag locale={l} className="size-5" />
                <span className="flex-1">{localeMeta[l].name}</span>
                {l === locale && <Check className="size-4" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
