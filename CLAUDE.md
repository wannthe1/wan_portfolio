@AGENTS.md

# Thiha (Wan) — Portfolio

Personal portfolio for Thiha ("Wan"), final-year IT student at Stamford International University, Bangkok. Targets full-stack software engineering and applied AI/ML roles.

## Stack

- **Next.js 16** (App Router, `src/`, `cacheComponents` on), **React 19**, **TypeScript** (strict)
- **Tailwind CSS v4** — tokens live in `src/app/globals.css` (`:root` / `.dark`), exposed via `@theme inline`
- `motion` (import from `motion/react`), `gsap` (AnimatedContent only), `three` (Lanyard only, lazy-loaded), `lucide-react`, `react-icons` (brand/social logos), `@vercel/analytics`, `@vercel/speed-insights`, `resend`
- Fonts via `next/font/google`: Plus Jakarta Sans (`font-sans`, UI) and JetBrains Mono (`font-mono`, tags/metadata/code)

## Commands

```bash
npm run dev     # local dev server (http://localhost:3000)
npm run lint    # ESLint (must pass clean)
npm run build   # production build (must pass clean)
npm start       # serve the production build
npm run resume  # rebuild public/resume.pdf from resume/resume.html (uses local Edge/Chrome)
```

## Folder structure

```
src/
  app/
    layout.tsx               # root layout: fonts, metadata, theme script, topo background, analytics
    page.tsx                 # home: About (ScrollExpand containing the lanyard + "Hi, I'm…" intro → timelines → folders/#projects) → Skills → PaperWipe(Contact → Footer)
    globals.css              # design tokens, dark variant, utilities (card, pill, glass, topo-bg)
    actions/contact.ts       # Server Action: validates + sends via Resend (fallback if no key)
    projects/[slug]/         # case-study page + per-project OG image (statically generated)
    opengraph-image.tsx      # site OG image
    sitemap.ts, robots.ts, not-found.tsx, icon.svg
  components/
    navbar.tsx               # floating glass pill nav (items in page order: About, Projects, Skills, Contact), sliding active pill + bubble mascot; flips light over .paper panels
    paper-wipe.tsx           # giant title + skewed light ("paper") panel that straightens on scroll
    intro-lanyard.tsx        # hanging 3D ID card in the About intro; lazy-loads Lanyard when the scroll-expand opens
    timeline.tsx             # education/experience timeline, entries light up mid-viewport
    folders.tsx              # glass folders; "Projects" (id=projects) opens <ProjectOrbit>, the others jump to sections. Any #projects link opens it
    project-orbit.tsx        # project images orbiting (React Bits OrbitImages); click one → details + case-study link
    theme-toggle.tsx, theme-script.tsx, architecture-diagram.tsx, footer.tsx
    i18n/                    # <T> (renders every language, CSS shows one), useLocale/useT, locale-script (pre-paint), flag LanguageSwitcher
    star-border/             # React Bits StarBorder (ported to TSX; CSS wrapped in @layer components so Tailwind classes override it) — intro Download Resume/View Projects + Send message buttons, star revealed on hover
    lanyard/                 # React Bits Lanyard (three.js, ported to TSX, CSS kept as-is)
    logo-loop/               # React Bits LogoLoop (ported to TSX, CSS kept as-is)
    socials-loop.tsx         # "Find me everywhere" loop in Contact, built from profile.socials
    orbit-images/            # React Bits OrbitImages (ported to TSX, CSS kept as-is)
    animated-content/        # React Bits AnimatedContent (GSAP + ScrollTrigger, ported to TSX) — staggered grid entrances
    scroll-expand/           # React Bits ScrollExpand (ported to TSX) — the "Hi, I'm" intro is its overlay content; minWidth={768} skips the expand on phones
    sections/                # about, skills, contact
    ui/                      # reveal (motion entrance), section-heading, brand-icons, skill-logo (skill name → bare icon + tooltip)
  data/portfolio.ts          # ← ALL content lives here (English)
  i18n/                      # config.ts (locales), ui.ts (interface text ×4 languages), content.ts (translations of portfolio.ts home-page content)
  lib/og.tsx                 # shared OG image renderer
public/
  projects/*.svg             # project visuals (placeholders)
  about-bg.svg               # ScrollExpand frame background (charcoal panel + contour lines) — profile.aboutMedia
  wan.jpg                    # professional photo (profile.portrait); the lanyard card-front.svg embeds a crop of it
  lanyard/                   # ID card front/back + strap art (the photo is embedded in card-front.svg; regenerate it when the photo changes)
  resume.pdf                 # résumé, generated from resume/resume.html with `npm run resume` (do not edit the PDF)
  topo.svg                   # topographic contour mask for the page background
```

## Content schema (`src/data/portfolio.ts`)

Edit content here only — components must not hard-code copy, links or project data.

- `site: SiteConfig` — production URL (`site.url`, used by metadata/sitemap/robots), title, description, keywords
- `profile: Profile` — name, nickname, headline, location, university, availability, focusAreas, email (main contact address), formInbox (where the contact form delivers), resumeUrl, resumeFileName, portrait, aboutMedia, socials[] (`kind, label, href, handle, color?` — order = socials loop order; kinds: facebook, line, instagram, tiktok, github, email, studentEmail, linkedin, phone), bio
- `projects: Project[]` — order = display order and prev/next order
  - `slug` (route `/projects/[slug]`), `title`, `kicker`, `category` (one of `projectCategories`), `summary`, `year`, `role`, `status`, `stack[]`, `highlights[]`, `links { github?, live?, play? }` (`play` = game page, e.g. Roblox → "Play on Roblox" button), `image` (path in `/public`)
  - `caseStudy`: `problem[]`, `architecture { summary, layers[{ name, nodes[{ id, label, detail }] }], flow[] }`, `decisions[{ title, decision, rationale }]`, `outcomes[{ value, label }]`, `learnings[]`
- `projectCategories` — allowed values for `project.category` (shown on case studies)
- `skillGroups: SkillGroup[]` — Tech Stack shows every skill as one flat field of logos (no cards or group titles); the groups only set the order, and `title`/`icon` are not displayed. Each skill renders as a logo via the `LOGOS` map in `ui/skill-logo.tsx` (keyed by the exact skill name); a name missing from the map falls back to a text chip, so add new skills there too
- `education`, `experience: TimelineEntry[]` (`title, org, period, description, badge?, tags?`), `coursework: string[]`

Adding a project: append to `projects` and add an image under `public/projects/` (16:10 works best). It appears in the Projects folder, the project orbit and gets a `/projects/[slug]` case study.

## Languages

The home page switches between English, Burmese (`my`), Chinese (`zh`) and Thai (`th`) in place — no per-language URLs; case-study pages stay English. The choice is saved in `localStorage("locale")` and applied to `<html data-locale lang>` before paint.

- Visible text: wrap in `<T v={...} />` (works in Server and Client Components). Attributes (aria-label, placeholder): `const t = useT(); t(ui.key)`.
- New interface text goes in `src/i18n/ui.ts` with all four languages. New home-page content in `portfolio.ts` should get a matching entry in `src/i18n/content.ts` (missing ones fall back to English).
- Burmese/Thai avoid gendered first-person pronouns. Burmese and Thai fonts are Noto Sans (loaded only when used); Chinese uses system fonts.
- The contact form posts the locale so server-action messages come back translated.

## Conventions

- Theme: "Monochrome Essence" — only `#FFFFFF`, `#E0E0E0`, `#616161`, `#212121` (raw vars `--white/--silver/--gray/--charcoal` in globals.css). Every other shade is a `color-mix()` of those four; never introduce a new hue. Exceptions: the language-switcher flags, and `--live` (green, `bg-live`), used only for the "open to work" status dot. Dark = `#212121` base (default), light/`.paper` = white/silver; the accent token is white on dark and charcoal on light. `.paper` re-applies light tokens inside dark mode (Contact panel); the About intro pins `.dark`. Project thumbnails sit in grayscale and colour in on hover.
- Colors: always use token utilities (`bg-bg`, `bg-bg-elevated`, `text-fg-muted`, `border-border`, `text-accent`…), never raw hex in components. Dark mode uses the `dark:` variant tied to `<html class="dark">`.
- Motion: single elements use `<Reveal>`; grids/lists that should stagger in use `<AnimatedContent stagger>` with the grid classes on the wrapper itself (used by the Tech Stack logos, Folders, Contact). Any new motion must honour reduced motion.
- SVG images through `next/image` need `unoptimized` (handled by checking `.endsWith(".svg")`).
- Brand/social icons: `SocialIcon` in `ui/brand-icons.tsx` maps each `SocialKind` to a react-icons logo (lucide has no brand icons). Adding a new kind means extending `SocialKind` and that map.
- Server Components by default; only add `"use client"` for interactivity.
- Don't use `new Date()` / request APIs at render time in Server Components (`cacheComponents` is enabled).

## Environment

See `.env.example`. Without `RESEND_API_KEY` the contact form validates normally and shows a friendly "email me directly" fallback.

- `RESEND_API_KEY` — Resend API key
- `CONTACT_TO_EMAIL` — inbox that receives messages (defaults to `profile.formInbox`; Resend only delivers to its own account address until a domain is verified)
- `CONTACT_FROM_EMAIL` — verified sender (defaults to `onboarding@resend.dev`)
