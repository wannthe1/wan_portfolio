"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./i18n/language-switcher";
import { T } from "./i18n/t";
import { ui } from "@/i18n/ui";

const navItems = [
  { id: "about", label: ui.navAbout },
  { id: "projects", label: ui.navProjects },
  { id: "skills", label: ui.navSkills },
  { id: "contact", label: ui.navContact },
] as const;

type SectionId = (typeof navItems)[number]["id"];

/** Which home-page section crosses the upper-middle of the viewport. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current: SectionId | null = null;
      for (const n of navItems) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= line) current = n.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);

  return enabled ? active : null;
}

/** True while a light ".paper" panel sits under the navbar, so the bar can flip to its light style. */
function useOverPaper() {
  const [over, setOver] = useState(false);
  useEffect(() => {
    const check = () => {
      const papers = document.querySelectorAll<HTMLElement>("main .paper");
      setOver(
        Array.from(papers).some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= 40 && r.bottom >= 40;
        }),
      );
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return over;
}

/**
 * On the home page the About intro opens with a scroll-expand frame (marked [data-nav-reveal]).
 * The centre pill stays hidden until that frame has fully expanded. Everywhere else it is always shown.
 */
function useExpandDone(enabled: boolean) {
  const [done, setDone] = useState(!enabled);
  useEffect(() => {
    if (!enabled) return;
    const check = () => {
      const root = document.querySelector<HTMLElement>("[data-nav-reveal]");
      const track = root?.firstElementChild;
      if (!root || !track) return setDone(true);
      const distance = Number(root.dataset.navReveal) || 1;
      setDone(-track.getBoundingClientRect().top >= window.innerHeight * distance * 0.98);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [enabled]);
  return enabled ? done : true;
}

/** Speech-bubble buddy (follows the text colour, so it flips over the light panel) that rides above the active link (nod to the reference). */
function Mascot() {
  return (
    <svg viewBox="0 0 28 28" className="size-6 drop-shadow-[0_2px_6px_rgb(0_0_0/0.35)]" aria-hidden>
      <path d="M14 2c6.6 0 11 4.2 11 9.8 0 5.6-4.4 9.4-11 9.4l-3 4-1.2-4.4C5.6 19.6 3 16.2 3 11.8 3 6.2 7.4 2 14 2Z" fill="var(--fg)" />
      <g className="origin-center animate-[blink_4s_infinite] [transform-box:fill-box]" fill="var(--bg)">
        <ellipse cx="10.5" cy="11.5" rx="1.9" ry="2.4" />
        <ellipse cx="17.5" cy="11.5" rx="1.9" ry="2.4" />
      </g>
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);
  const overPaper = useOverPaper();
  const showPill = useExpandDone(isHome);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 380, damping: 32 };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-4 pt-6 transition-colors ${overPaper ? "paper" : ""}`} style={{ background: "transparent" }}>
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <Link
          href="/"
          className="glass flex h-11 items-center gap-2 rounded-full border border-border px-4 font-mono text-sm font-medium text-fg"
          aria-label={`${profile.name} — home`}
        >
          <span className="text-accent">&lt;/&gt;</span>
          <span>{profile.nickname.toLowerCase()}.dev</span>
        </Link>

        {/* Desktop pill — hidden during the About scroll-expand, slides in once it has fully opened */}
        <ul
          inert={!showPill}
          aria-hidden={!showPill || undefined}
          className={`glass relative hidden h-12 items-center rounded-full border border-border p-1 shadow-soft transition-[opacity,translate] duration-500 ease-out md:flex motion-reduce:transition-none ${
            showPill ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
          }`}
        >
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={href(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 flex h-10 items-center rounded-full px-5 text-sm font-semibold transition-colors ${
                    isActive ? "text-accent-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <T v={item.label} />
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={spring}
                    className="absolute inset-0 rounded-full bg-accent"
                  >
                    <span className="absolute -top-[26px] left-1/2 -translate-x-1/2">
                      <Mascot />
                    </span>
                  </motion.span>
                )}
              </li>
            );
          })}
        </ul>

        <div className="glass flex h-11 items-center gap-1.5 rounded-full border border-border p-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-fg-muted md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl border border-border p-2 text-fg md:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={href(item.id)}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium ${
                      active === item.id ? "bg-accent-soft text-accent" : "text-fg-muted"
                    }`}
                  >
                    <T v={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
