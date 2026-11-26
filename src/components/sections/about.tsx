import { Briefcase, ChevronDown, Code2, Download, GraduationCap, MapPin } from "lucide-react";
import { education, experience, profile } from "@/data/portfolio";
import { IntroLanyard } from "@/components/intro-lanyard";
import { Timeline } from "@/components/timeline";
import { Folders } from "@/components/folders";
import ScrollExpand from "@/components/scroll-expand/ScrollExpand";
import StarBorder from "@/components/star-border/StarBorder";
import { T } from "@/components/i18n/t";
import { ui, fill } from "@/i18n/ui";
import { lx, profileTr } from "@/i18n/content";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative">
      <h2 id="about-title" className="sr-only">
        <T v={ui.aboutMe} />
      </h2>

      {/*
        The "Hi, I'm" intro lives inside React Bits ScrollExpand: the page opens on a small navy frame,
        the frame grows to full screen as you scroll, and the intro fades in over it before releasing.
        ".dark" pins the navy tokens so the intro stays navy in either theme.
      */}
      <ScrollExpand
        src={profile.aboutMedia}
        alt=""
        title={
          <span className="flex flex-col items-center gap-[0.35em]">
            <T v={fill(ui.hiTitle, { name: profile.nickname })} />
            <span className="text-[0.28em] font-medium tracking-normal text-white/70">
              <T v={ui.scroll} />
            </span>
          </span>
        }
        scrollHint={<ChevronDown aria-hidden className="mx-auto size-5 animate-bounce motion-reduce:animate-none" />}
        useWindowScroll
        minWidth={768}
        mediaZoom={1.3}
        overlayScrim={1}
        className="about-expand"
        scrollDistance={1.2}
        holdDistance={0.6}
        data-nav-reveal="1.2"
      >
        {/* Not positioned on purpose: the lanyard is absolutely placed against the full-screen overlay. */}
        <div className="dark w-full text-fg">
          {/* Hanging ID card (React Bits Lanyard): left half on desktop, top of the screen on phones */}
          <IntroLanyard className="absolute inset-x-0 top-0 h-[44%] md:inset-y-0 md:right-auto md:h-full md:w-1/2" />

          <div className="relative mx-auto max-w-md pt-[34vh] text-center md:mr-0 md:ml-[50%] md:max-w-xl md:pt-0 md:pr-6 md:pl-4 md:text-left lg:pl-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 py-1 pr-3 pl-2 font-mono text-[10px] text-white/80 backdrop-blur sm:text-[11px]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-live" />
              </span>
              <T v={lx(profile.availability, profileTr.availability)} />
            </span>
            <h1 className="mt-3 text-4xl leading-[0.95] font-extrabold tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">
              <span className="block text-fg-subtle">
                <T v={ui.hiIm} />
              </span>
              <span className="mt-1 block">{profile.name}</span>
              <span className="mt-2 block text-xl font-bold text-fg-muted sm:text-2xl lg:text-3xl">
                <T v={ui.aka} /> <span className="text-fg">{profile.nickname}</span>
              </span>
            </h1>
            <p className="mt-4 line-clamp-3 text-pretty text-sm leading-relaxed text-fg-muted sm:mt-6 md:line-clamp-none lg:text-base">
              <T v={lx(profile.bio, profileTr.bio)} />
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 font-mono text-xs text-fg-subtle md:justify-start">
              <MapPin className="size-3.5 text-accent" aria-hidden /> <T v={lx(profile.location, profileTr.location)} />
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-7 md:justify-start">
              {/* Star borders (React Bits StarBorder): hidden until hover, black & white to match the minimal palette */}
              <StarBorder
                as="a"
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                hover="reveal"
                radius={12}
                color="#ffffff"
                backgroundColor="#ffffff"
                textColor="#212121"
                borderColor="rgba(224,224,224,0.5)"
                className="h-10 px-5 text-sm font-semibold sm:h-11"
              >
                <Download className="size-4" aria-hidden /> <T v={ui.downloadResume} />
              </StarBorder>
              <StarBorder
                as="a"
                href="#projects"
                hover="reveal"
                radius={12}
                color="#ffffff"
                backgroundColor="rgba(97,97,97,0.18)"
                textColor="#ffffff"
                borderColor="rgba(224,224,224,0.22)"
                className="h-10 px-5 text-sm font-semibold sm:h-11"
              >
                <Code2 className="size-4" aria-hidden /> <T v={ui.viewProjects} />
              </StarBorder>
            </div>
            <p className="mt-5 hidden font-mono text-[11px] text-fg-subtle md:block">
              <T v={ui.grabCard} />
            </p>
          </div>
        </div>
      </ScrollExpand>

      <div className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {/* Education | Experience */}
        <div id="education" className="mt-24 grid scroll-mt-24 gap-16 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="mb-8 flex items-center gap-2 text-xl font-bold">
              <GraduationCap className="size-5 text-accent" aria-hidden /> <T v={ui.education} />
            </h3>
            <Timeline entries={education} />
          </div>
          <div>
            <h3 className="mb-8 flex items-center gap-2 text-xl font-bold">
              <Briefcase className="size-5 text-accent" aria-hidden /> <T v={ui.experience} />
            </h3>
            <Timeline entries={experience} />
          </div>
        </div>

        {/* Folders */}
        <div className="mt-28">
          <Folders />
        </div>
      </div>
    </section>
  );
}
