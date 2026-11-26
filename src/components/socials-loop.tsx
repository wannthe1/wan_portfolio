"use client";

import LogoLoop, { type LogoItem } from "@/components/logo-loop/LogoLoop";
import { SocialIcon } from "@/components/ui/brand-icons";
import { profile } from "@/data/portfolio";

// Built once at module load: LogoLoop re-measures whenever the `logos` array identity changes.
const logos: LogoItem[] = profile.socials.map((s) => ({
  node: <SocialIcon kind={s.kind} />,
  title: s.label,
  ariaLabel: `${s.label} — ${s.handle}`,
  href: s.href,
  hoverColor: "var(--fg)", // monochrome palette: brighten to the text colour instead of the brand colour
}));

const GAP = 64;
// Widest item (an icon with its label underneath, e.g. "LinkedIn") — about 56px.
const ITEM = 56;
// One full set of logos is about logos × (ITEM + GAP) wide. Keeping the band a bit narrower than
// that means each logo is on screen only once at a time, however many accounts there are.
const BAND = logos.length * (ITEM + GAP) - ITEM - GAP / 2;

/** "Find me everywhere": every social account as a clickable, looping logo (React Bits LogoLoop). */
export function SocialsLoop() {
  return (
    <LogoLoop
      logos={logos}
      speed={40}
      logoHeight={40}
      gap={GAP}
      hoverSpeed={0}
      scaleOnHover
      labels="below"
      fadeOutWidth={0.1}
      ariaLabel="Find me on"
      className="mx-auto max-w-full text-fg-muted"
      width={BAND}
    />
  );
}
