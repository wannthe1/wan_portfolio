"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import OrbitImages from "@/components/orbit-images/OrbitImages";
import { SiRoblox } from "react-icons/si";
import { GithubIcon } from "@/components/ui/brand-icons";
import { projects } from "@/data/portfolio";
import { T } from "@/components/i18n/t";
import { useT } from "@/components/i18n/use-locale";
import { lx, projectTr } from "@/i18n/content";
import { fill, ui } from "@/i18n/ui";

/**
 * Opens under the folders when "Projects" is clicked. Project images orbit (React Bits OrbitImages);
 * clicking one glides it to the front and shows its details + case-study link below.
 */
export function ProjectOrbit({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  const tr = projectTr[project.slug];
  const t = useT();
  // On narrow cards a wide ellipse would shrink the tiles too much, so the orbit becomes a circle.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setNarrow(entry.contentRect.width < 560));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const images = useMemo(() => projects.map((p) => ({ src: p.image, alt: p.title })), []);

  // Bring the orbit into view when it opens.
  useEffect(() => {
    const id = window.setTimeout(
      () => ref.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }),
      120,
    );
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <motion.div
      ref={ref}
      id="project-orbit"
      initial={reduce ? false : { opacity: 0, y: 32, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="card relative mt-10 scroll-mt-24 overflow-hidden px-4 pt-6 pb-8 sm:px-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <T v={ui.navProjects} />
          </h3>
          <p className="mt-1 font-mono text-xs text-fg-subtle">
            <T v={ui.orbitHint} />
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t(ui.closeProjects)}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <OrbitImages
        className="mt-2"
        images={images}
        shape={narrow ? "circle" : "ellipse"}
        radius={330}
        radiusX={560}
        radiusY={150}
        rotation={-6}
        duration={36}
        itemSize={narrow ? 300 : 240}
        itemRadius={24}
        depth={0.6}
        shadow={0.45}
        showPath
        pathColor="rgba(148,163,184,0.28)"
        pathDash={6}
        onItemClick={(index) => setSelected(index)}
        centerContent={
          <p className="hidden text-center font-mono text-[11px] tracking-[0.25em] text-fg-subtle uppercase md:block">
            <T v={fill(ui.projectsCount, { n: projects.length })} />
          </p>
        }
      />

      {/* Selected project */}
      <div className="mx-auto mt-4 max-w-2xl text-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.slug}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-mono text-xs text-accent">
              <T v={lx(project.kicker, tr?.kicker)} />
            </p>
            <h4 className="mt-1.5 text-2xl font-bold tracking-tight">{project.title}</h4>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-fg-muted">
              <T v={lx(project.summary, tr?.summary)} />
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-1.5" aria-label={t(ui.techStackLabel)}>
              {project.stack.map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center justify-center gap-2">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
              >
                <T v={ui.details} /> <ArrowRight className="size-4" aria-hidden />
              </Link>
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t(fill(ui.onGitHub, { title: project.title }))}
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-fg-muted transition-colors hover:text-fg"
                >
                  <GithubIcon className="size-4" />
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t(fill(ui.visit, { title: project.title }))}
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-fg-muted transition-colors hover:text-fg"
                >
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              )}
              {project.links.play && (
                <a
                  href={project.links.play}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold text-fg transition-colors hover:border-border-strong"
                >
                  <SiRoblox className="size-4" aria-hidden /> <T v={ui.playOnRoblox} />
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
