import type { ReactNode } from "react";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  id: string;
  title: ReactNode;
  description?: ReactNode;
}

/** Big centered section title, matching the reference's "About Me" / "Portfolio" headers. */
export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <h2 id={id} className="text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-pretty text-fg-muted md:text-lg">{description}</p>}
    </Reveal>
  );
}
