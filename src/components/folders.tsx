"use client";

import Image from "next/image";
import { AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import AnimatedContent from "@/components/animated-content/AnimatedContent";
import { ProjectOrbit } from "@/components/project-orbit";
import { coursework, projects, skillGroups } from "@/data/portfolio";
import { T } from "@/components/i18n/t";
import { useT } from "@/components/i18n/use-locale";
import { courseTr, lx, skillGroupTr } from "@/i18n/content";
import { ui } from "@/i18n/ui";

/** Folder artwork: back panel + tab, documents peeking out (they slide up on hover), front glass panel. */
function FolderArt({ count, label, sheets, open = false }: { count: number; label: ReactNode; sheets: ReactNode[]; open?: boolean }) {
  return (
    <>
      <div className="absolute inset-x-0 top-5 bottom-0 rounded-3xl border border-fg/10 bg-gradient-to-b from-fg/[0.09] to-fg/[0.02]" />
      <div className="absolute top-0 right-6 h-8 w-32 rounded-t-2xl border border-b-0 border-fg/10 bg-fg/[0.08]" />

      <div className="absolute inset-x-5 top-9 bottom-16 isolate z-0">
        {sheets.map((sheet, i) => (
          <div
            key={i}
            className="absolute inset-x-0 top-0 h-32"
            style={{
              transform: `translate(${(i - 1) * 10}px, ${i * 8}px) rotate(${(i - 1) * 3}deg)`,
              zIndex: i,
            }}
          >
            <div
              className={`size-full overflow-hidden rounded-xl border border-black/10 bg-white shadow-lg transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-10 group-focus-visible:-translate-y-10 motion-reduce:transition-none ${
                open ? "-translate-y-10" : ""
              }`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {sheet}
            </div>
          </div>
        ))}
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 z-10 flex h-[58%] items-end justify-between rounded-3xl border bg-fg/[0.06] p-5 text-left shadow-[0_-10px_30px_-10px_rgb(0_0_0/0.5)] backdrop-blur-xl transition-colors group-hover:border-fg/25 group-focus-visible:border-accent ${
          open ? "border-accent/60" : "border-fg/15"
        }`}
      >
        <div>
          <p className="text-4xl font-extrabold tracking-tight text-fg">{count}</p>
          <p className="text-sm font-medium text-fg-muted">{label}</p>
        </div>
        <span
          className={`flex size-11 items-center justify-center rounded-full border border-fg/15 transition-all group-hover:bg-accent group-hover:text-accent-fg ${
            open ? "bg-accent text-accent-fg" : "bg-fg/5 text-fg-muted"
          }`}
        >
          <ArrowUpRight className={`size-4 transition-transform duration-300 ${open ? "rotate-90" : ""}`} aria-hidden />
        </span>
      </div>
    </>
  );
}

const folderClass = "group relative block h-60 w-full [perspective:900px] focus-visible:outline-none";

/**
 * Glass folders. "Skills" and "Core Courses" jump to their sections; "Projects" opens the
 * project orbit (React Bits OrbitImages) right below the folders. Any link to #projects
 * (navbar, "View Projects") opens it too.
 */
export function Folders() {
  const [orbitOpen, setOrbitOpen] = useState(false);
  const t = useT();

  useEffect(() => {
    const open = () => setOrbitOpen(true);
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      const href = link?.getAttribute("href");
      if (href === "#projects" || href === "/#projects") open();
    };
    // Arriving on /#projects (e.g. "All projects" from a case study) opens it as well.
    const raf = window.location.hash === "#projects" ? requestAnimationFrame(open) : 0;
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const skillCount = skillGroups.reduce((n, g) => n + g.skills.length, 0);

  const projectSheets = projects.slice(0, 3).map((p) => (
    <div key={p.slug} className="relative size-full bg-[#212121]">
      <Image src={p.image} alt="" fill unoptimized={p.image.endsWith(".svg")} sizes="280px" className="object-cover object-top grayscale transition-[filter] duration-500 group-hover:grayscale-0" />
    </div>
  ));

  const skillSheets = skillGroups.slice(0, 3).map((g) => (
    <div key={g.title} className="size-full p-3 text-[#212121]">
      <p className="font-mono text-[10px] font-semibold text-[#616161] uppercase">
        <T v={lx(g.title, skillGroupTr[g.title])} />
      </p>
      <div className="mt-2 flex flex-wrap gap-1">
        {g.skills.map((s) => (
          <span key={s} className="rounded-md bg-[#e0e0e0]/70 px-1.5 py-0.5 text-[10px] font-medium">
            {s}
          </span>
        ))}
      </div>
    </div>
  ));

  const courseSheets = coursework.slice(0, 3).map((c) => (
    <div key={c} className="size-full bg-white p-3 text-[#212121]">
      <p className="font-mono text-[9px] tracking-widest text-[#616161] uppercase">
        <T v={ui.coursework} />
      </p>
      <p className="mt-1 text-xs font-bold">
        <T v={lx(c, courseTr[c])} />
      </p>
      <div className="mt-2 space-y-1.5">
        <div className="h-1 w-4/5 rounded bg-[#e0e0e0]" />
        <div className="h-1 w-3/5 rounded bg-[#e0e0e0]" />
        <div className="h-1 w-2/3 rounded bg-[#e0e0e0]" />
      </div>
    </div>
  ));

  return (
    <div id="projects" className="scroll-mt-28">
      <AnimatedContent
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        distance={80}
        tilt={18}
        duration={0.8}
        ease="back.out(1.4)"
        stagger={0.12}
        threshold={0.15}
      >
        <button
          type="button"
          onClick={() => setOrbitOpen((o) => !o)}
          aria-expanded={orbitOpen}
          aria-controls="project-orbit"
          aria-label={`${projects.length} ${t(ui.folderProjects)} — ${t(orbitOpen ? ui.closeOrbit : ui.openOrbit)}`}
          className={folderClass}
        >
          <FolderArt count={projects.length} label={<T v={ui.folderProjects} />} sheets={projectSheets} open={orbitOpen} />
        </button>
        <a href="#skills" aria-label={`${skillCount} ${t(ui.folderSkills)} — ${t(ui.jumpToSection)}`} className={folderClass}>
          <FolderArt count={skillCount} label={<T v={ui.folderSkills} />} sheets={skillSheets} />
        </a>
        <a href="#education" aria-label={`${coursework.length} ${t(ui.folderCourses)} — ${t(ui.jumpToSection)}`} className={folderClass}>
          <FolderArt count={coursework.length} label={<T v={ui.folderCourses} />} sheets={courseSheets} />
        </a>
      </AnimatedContent>

      <AnimatePresence>{orbitOpen && <ProjectOrbit key="orbit" onClose={() => setOrbitOpen(false)} />}</AnimatePresence>
    </div>
  );
}
