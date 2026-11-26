"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import type { TimelineEntry } from "@/data/portfolio";
import { T } from "@/components/i18n/t";
import { courseTr, lx, timelineTr } from "@/i18n/content";

function initials(org: string) {
  return org
    .split(/[\s/—-]+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

/** A single entry; it "lights up" while it crosses the middle of the viewport. */
function Item({ entry, index }: { entry: TimelineEntry; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "-38% 0px -38% 0px" });
  const tr = timelineTr[entry.title];

  return (
    <li
      ref={ref}
      className={`relative pb-10 pl-14 transition-opacity duration-500 last:pb-0 ${lit ? "opacity-100" : "opacity-45"}`}
    >
      <span
        aria-hidden
        className={`absolute top-0 left-0 flex size-9 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-all duration-500 ${
          lit
            ? "border-fg bg-fg text-bg shadow-[0_0_0_6px_var(--accent-soft)]"
            : "border-border-strong bg-bg-elevated text-fg-subtle"
        }`}
      >
        {index + 1}
      </span>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="flex size-7 items-center justify-center rounded-lg border border-border bg-bg-muted font-mono text-[10px] font-bold text-accent"
          >
            {initials(entry.org) || "•"}
          </span>
          <span className="text-sm font-semibold">
            <T v={lx(entry.org, tr?.org)} />
          </span>
        </div>
        <span className="rounded-full border border-border bg-bg-muted px-2.5 py-0.5 font-mono text-[11px] text-fg-muted">
          <T v={lx(entry.period, tr?.period)} />
        </span>
      </div>
      <h4 className="mt-2.5 text-lg font-bold tracking-tight">
        <T v={lx(entry.title, tr?.title)} />
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
        <T v={lx(entry.description, tr?.description)} />
      </p>
      {(entry.badge || entry.tags) && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {entry.badge && (
            <li className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] text-accent">
              <T v={lx(entry.badge, tr?.badge)} />
            </li>
          )}
          {entry.tags?.map((t) => (
            <li key={t} className="pill">
              <T v={lx(t, courseTr[t])} />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-px before:bg-gradient-to-b before:from-border-strong before:via-border-strong before:to-transparent">
      {entries.map((e, i) => (
        <Item key={e.title} entry={e} index={i} />
      ))}
    </ol>
  );
}
