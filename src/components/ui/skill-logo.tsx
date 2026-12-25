import type { ComponentType } from "react";
import {
  SiCisco,
  SiCss,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
  SiVirtualbox,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import {
  TbBinaryTree,
  TbBuildingWarehouse,
  TbChartDots3,
  TbDatabaseSearch,
  TbNetwork,
  TbSql,
} from "react-icons/tb";

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

/**
 * Logo for each skill name in `skillGroups` (src/data/portfolio.ts). Brand logos come from Simple Icons;
 * concepts with no brand (SQL, the AI/ML topics) use a descriptive Tabler icon.
 * A skill missing from this map falls back to a text chip, so new skills never disappear.
 */
const LOGOS: Record<string, Icon> = {
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  SQL: TbSql,
  Java: FaJava,
  "Next.js": SiNextdotjs,
  React: SiReact,
  "Tailwind CSS": SiTailwindcss,
  HTML: SiHtml5,
  CSS: SiCss,
  "Node.js": SiNodedotjs,
  FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  Firebase: SiFirebase,
  "Prisma ORM": SiPrisma,
  "Linux / Ubuntu": SiUbuntu,
  Docker: SiDocker,
  Git: SiGit,
  "Cisco Networking": SiCisco,
  VirtualBox: SiVirtualbox,
  PyTorch: SiPytorch,
  "Hugging Face": SiHuggingface,
  "scikit-learn": SiScikitlearn,
  "Altair AI Studio": TbChartDots3,
  "Classification Models": TbBinaryTree,
  "Neural Networks": TbNetwork,
  "Data Mining": TbDatabaseSearch,
  "Data Warehousing": TbBuildingWarehouse,
};

/** A skill shown as its logo; the name appears as a tooltip on hover or keyboard focus. */
export function SkillLogo({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const box = size === "lg" ? "size-14" : "size-10";
  const icon = size === "lg" ? "size-11" : "size-8";
  const Logo = LOGOS[name];
  if (!Logo) {
    return (
      <span className="inline-flex h-10 items-center font-mono text-xs text-fg-muted">{name}</span>
    );
  }
  return (
    <span
      tabIndex={0}
      role="img"
      aria-label={name}
      className={`group/logo relative inline-flex ${box} items-center justify-center rounded-md text-fg-muted transition-[color,scale] duration-200 outline-none hover:scale-110 hover:text-fg focus-visible:text-fg focus-visible:ring-2 focus-visible:ring-[var(--ring)] motion-reduce:transition-none motion-reduce:hover:scale-100`}
    >
      <Logo className={icon} aria-hidden />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 rounded-md bg-fg px-2 py-1 font-mono text-[11px] whitespace-nowrap text-bg opacity-0 transition-[opacity,translate] duration-200 group-hover/logo:translate-y-0 group-hover/logo:opacity-100 group-focus-visible/logo:translate-y-0 group-focus-visible/logo:opacity-100"
      >
        {name}
      </span>
    </span>
  );
}
