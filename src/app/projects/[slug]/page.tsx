import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getAdjacentProjects, getProject, projects } from "@/data/portfolio";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Reveal } from "@/components/ui/reveal";
import { SiRoblox } from "react-icons/si";
import { GithubIcon } from "@/components/ui/brand-icons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

function Section({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-t border-border py-12 md:grid-cols-[200px_1fr] md:gap-10">
        <h2 className="flex items-baseline gap-2 font-mono text-xs tracking-wider text-fg-subtle uppercase md:sticky md:top-28 md:self-start">
          <span className="text-accent">{index}</span> {title}
        </h2>
        <div>{children}</div>
      </section>
    </Reveal>
  );
}

/**
 * Navbar and footer are URL-independent, so they stay in the shared App Shell. The case study reads
 * `params`, so it lives behind <Suspense> (Next 16 instant-navigation rule). Every slug is prerendered,
 * so the fallback only flashes on a cold client navigation.
 */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

function CaseStudySkeleton() {
  return (
    <main id="main" aria-busy="true" className="mx-auto max-w-5xl animate-pulse px-4 pt-32 pb-16 sm:px-6">
      <div className="h-3 w-24 rounded bg-bg-muted" />
      <div className="mt-8 h-3 w-40 rounded bg-bg-muted" />
      <div className="mt-4 h-12 w-3/4 rounded-lg bg-bg-muted" />
      <div className="mt-5 h-4 w-full max-w-3xl rounded bg-bg-muted" />
      <div className="mt-2 h-4 w-2/3 rounded bg-bg-muted" />
      <div className="mt-10 aspect-[16/8] rounded-2xl bg-bg-muted" />
    </main>
  );
}

async function CaseStudy({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.slug);
  const cs = project.caseStudy;

  return (
    <main id="main" className="mx-auto max-w-5xl px-4 pt-32 pb-16 sm:px-6">
      <Reveal immediate>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-3.5" aria-hidden /> All projects
        </Link>
      </Reveal>

      <header className="mt-8">
        <Reveal immediate delay={0.05}>
          <p className="font-mono text-xs text-accent">{project.kicker}</p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight md:text-5xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-fg-muted">{project.summary}</p>
        </Reveal>

        <Reveal immediate delay={0.12}>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {[
              ["Role", project.role],
              ["Year", project.year],
              ["Status", project.status],
              ["Category", project.category],
            ].map(([k, v]) => (
              <div key={k} className="bg-bg-elevated px-4 py-3">
                <dt className="font-mono text-[11px] text-fg-subtle uppercase">{k}</dt>
                <dd className="mt-1 text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal immediate delay={0.16}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.stack.map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium hover:border-border-strong"
                >
                  <GithubIcon className="size-4" /> Source
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-accent-fg"
                >
                  <ExternalLink className="size-4" aria-hidden /> Visit live
                </a>
              )}
              {project.links.play && (
                <a
                  href={project.links.play}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-accent-fg"
                >
                  <SiRoblox className="size-4" aria-hidden /> Play on Roblox
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </header>

      <Reveal immediate delay={0.2}>
        <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-2xl border border-border bg-bg-muted">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority
            unoptimized={project.image.endsWith(".svg")}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
      </Reveal>

      <div className="mt-16">
        <Section index="01" title="Problem">
          <div className="space-y-4 text-pretty leading-relaxed text-fg-muted">
            {cs.problem.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </Section>

        <Section index="02" title="Architecture">
          <p className="mb-6 text-pretty leading-relaxed text-fg-muted">{cs.architecture.summary}</p>
          <ArchitectureDiagram layers={cs.architecture.layers} />
          <ol className="mt-8 space-y-3">
            {cs.architecture.flow.map((step, i) => (
              <li key={step.slice(0, 32)} className="flex gap-4 text-sm leading-relaxed">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[11px] text-accent">
                  {i + 1}
                </span>
                <span className="text-fg-muted">{step}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section index="03" title="Key Decisions">
          <div className="grid gap-4">
            {cs.decisions.map((d) => (
              <article key={d.title} className="card p-5">
                <h3 className="font-semibold">{d.title}</h3>
                <p className="mt-2 text-sm text-fg">
                  <span className="font-mono text-xs text-accent">decision → </span>
                  {d.decision}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  <span className="font-mono text-xs text-fg-subtle">why → </span>
                  {d.rationale}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section index="04" title="Outcomes">
          <dl className="grid gap-4 sm:grid-cols-3">
            {cs.outcomes.map((o) => (
              <div key={o.label} className="card p-5">
                <dt className="sr-only">{o.label}</dt>
                <dd className="text-3xl font-bold tracking-tight text-accent">{o.value}</dd>
                <dd className="mt-1 text-sm text-fg-muted">{o.label}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 font-mono text-xs tracking-wider text-fg-subtle uppercase">Learnings</h3>
          <ul className="mt-3 space-y-2">
            {cs.learnings.map((l) => (
              <li key={l} className="flex gap-2 text-sm text-fg-muted">
                <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" /> {l}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <nav aria-label="More projects" className="mt-8 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link href={`/projects/${prev.slug}`} className="card group p-5 transition-colors hover:border-border-strong">
          <span className="flex items-center gap-1.5 font-mono text-xs text-fg-subtle">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden /> Previous
          </span>
          <span className="mt-2 block font-semibold group-hover:text-accent">{prev.title}</span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="card group p-5 text-right transition-colors hover:border-border-strong"
        >
          <span className="flex items-center justify-end gap-1.5 font-mono text-xs text-fg-subtle">
            Next <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
          <span className="mt-2 block font-semibold group-hover:text-accent">{next.title}</span>
        </Link>
      </nav>
    </main>
  );
}
