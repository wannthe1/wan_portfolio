import { getProject, projects } from "@/data/portfolio";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug) ?? projects[0];
  return renderOg({
    kicker: `Case study · ${project.kicker}`,
    title: project.title,
    subtitle: project.summary.length > 140 ? `${project.summary.slice(0, 137)}…` : project.summary,
    tags: project.stack,
  });
}
