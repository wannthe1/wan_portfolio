import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";
import { SocialIcon } from "@/components/ui/brand-icons";
import { T } from "@/components/i18n/t";
import { ui } from "@/i18n/ui";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="font-mono text-xs text-fg-subtle">© {profile.name}</p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-3">
          <ul className="flex items-center gap-1">
            {profile.socials.map((s) => (
              <li key={s.kind}>
                <a
                  href={s.href}
                  target={s.kind === "email" || s.kind === "phone" ? undefined : "_blank"}
                  rel={s.kind === "email" || s.kind === "phone" ? undefined : "noreferrer"}
                  aria-label={s.label}
                  className="inline-flex size-9 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg"
                >
                  <SocialIcon kind={s.kind} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          {/* #main is the top of the content on every page (home and case studies) */}
          <a
            href="#main"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-xs font-semibold text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            <T v={ui.backToTop} />
            <ArrowUp
              className="size-3.5 transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
