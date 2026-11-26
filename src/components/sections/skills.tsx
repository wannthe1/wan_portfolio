import { skillGroups } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillLogo } from "@/components/ui/skill-logo";
import AnimatedContent from "@/components/animated-content/AnimatedContent";
import { T } from "@/components/i18n/t";
import { ui } from "@/i18n/ui";

// One field of logos, in the order the groups list them (groups stay in the data for ordering only).
const skills = [...new Set(skillGroups.flatMap((group) => group.skills))];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        id="skills-title"
        title={<T v={ui.techStack} />}
        description={<T v={ui.techStackDesc} />}
      />

      <AnimatedContent
        role="list"
        aria-labelledby="skills-title"
        className="mx-auto flex max-w-md flex-wrap justify-center gap-x-8 gap-y-7 sm:gap-x-10 sm:gap-y-9"
        distance={30}
        blur={4}
        duration={0.6}
        stagger={0.03}
        threshold={0.15}
      >
        {skills.map((s) => (
          <div key={s} role="listitem">
            <SkillLogo name={s} size="lg" />
          </div>
        ))}
      </AnimatedContent>
    </section>
  );
}
