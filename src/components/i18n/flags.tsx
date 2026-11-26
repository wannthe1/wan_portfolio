import { useId } from "react";
import type { Locale } from "@/i18n/config";

/**
 * Small inline flags for the language switcher (emoji flags don't render on Windows).
 * They are the only multi-colour artwork on the site, so they stay tiny.
 */

/** Points of a five-pointed star centred on (cx, cy). */
function star(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.382;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + radius * Math.cos(a)).toFixed(2)},${(cy + radius * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

function UnitedKingdom() {
  const id = useId();
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <clipPath id={`${id}t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function Myanmar() {
  return (
    <svg viewBox="0 0 18 12" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <rect width="18" height="4" fill="#FECB00" />
      <rect y="4" width="18" height="4" fill="#34B233" />
      <rect y="8" width="18" height="4" fill="#EA2839" />
      <polygon points={star(9, 6.6, 4.6)} fill="#fff" />
    </svg>
  );
}

function China() {
  return (
    <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <rect width="30" height="20" fill="#EE1C25" />
      <polygon points={star(5, 5, 3)} fill="#FFFF00" />
      <polygon points={star(10, 2, 1)} fill="#FFFF00" />
      <polygon points={star(12, 4, 1)} fill="#FFFF00" />
      <polygon points={star(12, 7, 1)} fill="#FFFF00" />
      <polygon points={star(10, 9, 1)} fill="#FFFF00" />
    </svg>
  );
}

function Thailand() {
  return (
    <svg viewBox="0 0 9 6" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <rect width="9" height="6" fill="#A51931" />
      <rect y="1" width="9" height="4" fill="#F4F5F8" />
      <rect y="2" width="9" height="2" fill="#2D2A4A" />
    </svg>
  );
}

const FLAGS: Record<Locale, () => React.JSX.Element> = {
  en: UnitedKingdom,
  my: Myanmar,
  zh: China,
  th: Thailand,
};

export function Flag({ locale, className = "" }: { locale: Locale; className?: string }) {
  const Art = FLAGS[locale];
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 ${className}`}>
      <Art />
    </span>
  );
}
