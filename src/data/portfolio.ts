/**
 * Single source of truth for all portfolio content.
 * Edit copy, links, projects and timeline entries here — components only render this data.
 * See CLAUDE.md for the schema contract.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type SocialKind =
  | "facebook"
  | "line"
  | "instagram"
  | "tiktok"
  | "github"
  | "email"
  | "studentEmail"
  | "linkedin"
  | "phone";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
  /** Short display value, e.g. "@thiha" */
  handle: string;
  /** Brand colour the logo turns on hover in the socials loop */
  color?: string;
}

export interface Profile {
  name: string;
  nickname: string;
  headline: string;
  location: string;
  university: string;
  availability: string;
  focusAreas: string[];
  /** Main contact address: shown on the site, ID card and résumé */
  email: string;
  /** Where the contact form delivers. Must be the Resend account's own address until a sending domain is verified. */
  formInbox: string;
  resumeUrl: string;
  /** File name visitors get when they download the résumé */
  resumeFileName: string;
  /** Professional photo. The lanyard ID card art (public/lanyard/card-front.svg) embeds its own crop of it. */
  portrait: string;
  /** Image (or video) inside the About scroll-expand frame. */
  aboutMedia: string;
  socials: SocialLink[];
  /** ~40-word bio shown beside the portrait */
  bio: string;
}

export const projectCategories = [
  "AI / ML",
  "Full-Stack",
  "Systems & Security",
  "Game & Product",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface ArchitectureNode {
  id: string;
  label: string;
  /** Short technical caption, rendered in mono */
  detail: string;
}

export interface ArchitectureLayer {
  name: string;
  nodes: ArchitectureNode[];
}

export interface TechnicalDecision {
  title: string;
  /** What we chose */
  decision: string;
  /** Why, and what it cost */
  rationale: string;
}

export interface Outcome {
  value: string;
  label: string;
}

export interface CaseStudy {
  problem: string[];
  architecture: {
    summary: string;
    /** Rendered left→right (top→bottom on mobile) as a component flow */
    layers: ArchitectureLayer[];
    /** Ordered request/data flow narrative */
    flow: string[];
  };
  decisions: TechnicalDecision[];
  outcomes: Outcome[];
  learnings: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** Eyebrow label, e.g. "Flagship Full-Stack System" */
  kicker: string;
  category: ProjectCategory;
  summary: string;
  year: string;
  role: string;
  status: "Shipped" | "In Production" | "Live" | "Live Testing" | "Working Prototype" | "Coursework";
  stack: string[];
  highlights: string[];
  /** play = the game page (e.g. Roblox) — shows a "Play" button */
  links: { github?: string; live?: string; play?: string };
  /** Path under /public */
  image: string;
  caseStudy: CaseStudy;
}

export interface SkillGroup {
  title: string;
  icon: "code" | "layout" | "database" | "server" | "brain";
  skills: string[];
}

export interface TimelineEntry {
  title: string;
  org: string;
  period: string;
  description: string;
  /** Small pill next to the org, e.g. "Undergraduate" */
  badge?: string;
  tags?: string[];
}

export interface SiteConfig {
  url: string;
  title: string;
  description: string;
  keywords: string[];
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export const site: SiteConfig = {
  url: "https://wannthe1.vercel.app",
  title: "Thiha (Wan) — Full-Stack & AI/ML Engineer",
  description:
    "Final-year Information Technology student at Stamford International University building real-time full-stack systems, dashboards and games.",
  keywords: [
    "Thiha",
    "Wan",
    "Full-Stack Engineer",
    "Software Engineer",
    "AI/ML",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Bangkok",
    "Stamford International University",
  ],
};

export const profile: Profile = {
  name: "Thiha",
  nickname: "Wan",
  headline: "Final-Year Information Technology Student & Full-Stack Builder",
  location: "Bangkok, Thailand",
  university: "B.S. in Information Technology, Stamford International University",
  availability: "Open to Software Engineering & Product Roles",
  focusAreas: ["Full-Stack Engineering", "Real-Time Systems", "Applied AI/ML"],
  email: "2403200009@students.stamford.edu",
  formInbox: "wannnthe1@gmail.com",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Thiha_Resume.pdf",
  // Professional photo (head and shoulders, 4:5). The ID card art embeds its own crop — see public/lanyard/card-front.svg.
  portrait: "/wan.jpg",
  // Background of the About scroll-expand frame (plain navy panel). An image or looping video also works.
  aboutMedia: "/about-bg.svg",
  // Order = order in the "Find me" logo loop.
  socials: [
    { kind: "line", label: "LINE", href: "https://line.me/ti/p/~wannisthe1", handle: "~wannisthe1", color: "#06c755" },
    { kind: "github", label: "GitHub", href: "https://github.com/wannthe1", handle: "@wannthe1" },
    { kind: "studentEmail", label: "Student Mail", href: "mailto:2403200009@students.stamford.edu", handle: "2403200009@students.stamford.edu" },
    { kind: "email", label: "Gmail", href: "mailto:wannnthe1@gmail.com", handle: "wannnthe1@gmail.com", color: "#ea4335" },
    { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/thiha-076a102b6/", handle: "in/thiha-076a102b6", color: "#0a66c2" },
    { kind: "phone", label: "Phone", href: "tel:+66653325337", handle: "065 332 5337", color: "#22c55e" },
  ],
  bio: "I'm a final-year Information Technology student in Bangkok who enjoys the unglamorous parts of software: schema design, cache invalidation, and the state machine behind a button that says \"Order ready\". Lately I've been pulling that rigor into applied AI/ML.",
};

export const projects: Project[] = [
  {
    slug: "game-chat-moderation",
    title: "Game Chat Moderation",
    kicker: "Machine Learning & NLP",
    category: "AI / ML",
    summary:
      "Toxicity and scam detection for game chat: a fine-tuned DistilBERT model scores each message, an API allows it, blocks it or sends it to a person, and moderators settle the unsure ones in a dashboard.",
    year: "2026",
    role: "Solo Developer",
    status: "Working Prototype",
    stack: ["Python", "PyTorch", "Hugging Face", "scikit-learn", "ONNX Runtime", "FastAPI"],
    highlights: [
      "F1 of 0.825 on 4,281 real Dota 2 messages from matches the model never saw",
      "Undoes disguised spelling (“tr4sh” → “trash”), catching 13–14 of 16 disguised insults instead of 3–4",
      "About 13 ms per message on a laptop CPU, no GPU needed",
    ],
    links: { github: "https://github.com/wannthe1/game-chat-moderation" },
    image: "/projects/game-chat-moderation-dashboard.jpg",
    caseStudy: {
      problem: [
        "Game chat moves too fast for people to read all of it, and simple word lists fail both ways: they miss insults spelled “tr4sh” and flag harmless messages that happen to contain a listed word.",
        "A model that is sometimes wrong also can’t be the only judge. The goal was a system that acts alone when it is confident, asks a person when it isn’t, and is honest about where it fails.",
      ],
      architecture: {
        summary:
          "Training happens offline in PyTorch. The finished model is exported to ONNX, so the API runs on an ordinary CPU without PyTorch. Every message is cleaned, scored and passed through a small policy file that decides what happens to it.",
        layers: [
          {
            name: "Model",
            nodes: [
              { id: "decode", label: "Text Decoder", detail: "undoes disguised spelling" },
              { id: "bert", label: "DistilBERT", detail: "toxic + scam · ONNX" },
              { id: "calib", label: "Calibration", detail: "Platt scaling" },
            ],
          },
          {
            name: "Service",
            nodes: [
              { id: "api", label: "FastAPI", detail: "single + batch scoring" },
              { id: "policy", label: "Policy", detail: "allow · review · block" },
            ],
          },
          {
            name: "People",
            nodes: [
              { id: "dash", label: "Moderator Dashboard", detail: "review queue · undo" },
              { id: "export", label: "Decision Export", detail: "labels for retraining" },
            ],
          },
        ],
        flow: [
          "A message reaches the API, which cleans the text and undoes disguised spelling before the model reads it.",
          "DistilBERT gives it a toxic score and a scam score, and calibration makes those scores behave roughly like probabilities.",
          "The policy file decides: toxic messages go to review at 0.20 and are blocked at 0.90, while scams always go to a person.",
          "Moderators mark each message harmless, toxic or scam with buttons or keys. Blocked messages have their own list, so wrong blocks get noticed.",
          "Decisions download as training data. The text of allowed messages is never stored, and flagged text is deleted after 30 days.",
        ],
      },
      decisions: [
        {
          title: "Re-split the data by match",
          decision: "Rebuilt the training and test sets so no match appears in both.",
          rationale:
            "The dataset’s official files share 1,772 matches, so a model could score well by recognising conversations it had already seen. The new split measures messages from matches that are truly new.",
        },
        {
          title: "Trace the bias, then report what’s left",
          decision: "Added real comments and short templates after the first model treated the word “gay” as an insult.",
          rationale:
            "93% of the training messages containing that word were toxic. Correct answers on harmless identity messages rose from 14–16 to 18–20 out of 20, but false alarms on real-world comments did not fall (6% before, 8% after), and the project says so.",
        },
        {
          title: "Decode the text instead of training on disguises",
          decision: "A decoder rewrites disguised spelling before the model reads it.",
          rationale:
            "Training on disguised copies barely helped and made normal chat worse. Decoding worked, for a small cost: PR-AUC on normal chat went from 0.889 to 0.884.",
        },
        {
          title: "Never auto-block scams",
          decision: "Suspected scams always go to a person, however confident the model is.",
          rationale:
            "A cutoff that was 99% precise on validation data blocked 28 of 165 harmless messages in the test, all from one phrase. A wrong block costs more than a short review.",
        },
      ],
      outcomes: [
        { value: "0.825", label: "F1 for toxicity on unseen matches (TF-IDF baseline: 0.806)" },
        { value: "13–14 / 16", label: "disguised insults caught in a small test, up from 3–4" },
        { value: "13 ms", label: "typical time per message on a laptop CPU" },
      ],
      learnings: [
        "Check the split before trusting the score: leaked matches make any model look better than it is.",
        "On real chat, fine-tuning beat a simple TF-IDF baseline by only a little. The bigger gains came from studying the mistakes.",
        "Scam data and the hand-written tests were created with an AI assistant and are small, so those scores are rough. Sarcasm is still missed.",
      ],
    },
  },
  {
    // Built with a teammate (GitHub: n1-ckel); published on wannthe1 with their permission, MIT-licensed, credited in the README.
    slug: "tableorder-mm",
    title: "TableOrder MM",
    kicker: "QR Table Ordering for Restaurants",
    category: "Full-Stack",
    summary:
      "A QR table-ordering system for restaurants in Myanmar: guests scan the code on their table and order from their own phone, and the order appears instantly on the kitchen screen — in English and Burmese, built to survive patchy internet.",
    year: "2026",
    role: "Co-developer (team of 2)",
    status: "Live",
    stack: ["Next.js 14", "React", "JavaScript", "Firebase Firestore", "Firebase Auth", "Vercel"],
    highlights: [
      "Real-time orders from table to kitchen to cashier with Firestore listeners",
      "Offline-tolerant: orders queue on the guest’s phone and kitchen keeps working through short outages",
      "Tamper-proof bills priced from the menu, with Firestore rules locking paid and cancelled orders",
    ],
    links: {
      github: "https://github.com/wannthe1/tableorder-mm",
      live: "https://tableorder-mm.vercel.app",
    },
    image: "/projects/tableorder-mm.svg",
    caseStudy: {
      problem: [
        "In many Myanmar restaurants orders still travel by paper slip: staff write the order at the table, walk it to the kitchen, then add it all up again at the cashier. It’s slow at busy hours, mistakes are easy, and the owner has no clear sales record.",
        "We wanted guests to order from their own phone without installing anything, every station to see the same order instantly, and the whole thing to run on free plans, cheap phones and internet that drops out.",
      ],
      architecture: {
        summary:
          "A Next.js app on Vercel with four screens. Firebase Firestore is the database and the real-time channel: every screen listens to the same restaurant’s orders. Firebase Auth signs staff in, and Firestore security rules decide what each role may read or change.",
        layers: [
          {
            name: "Screens",
            nodes: [
              { id: "guest", label: "Table Ordering", detail: "/r/[restaurant]/t/[table] · no login" },
              { id: "kitchen", label: "Kitchen", detail: "live order board" },
              { id: "cashier", label: "Cashier", detail: "table bills · receipts" },
              { id: "admin", label: "Admin", detail: "menu · QR codes · staff · sales" },
            ],
          },
          {
            name: "App logic",
            nodes: [
              { id: "bill", label: "Billing", detail: "menu-priced · merged lines" },
              { id: "roles", label: "Roles & Permissions", detail: "kitchen · cancel · cashier · sold-out" },
              { id: "i18n", label: "Language & Theme", detail: "EN · မြန်မာ · light / dark" },
            ],
          },
          {
            name: "Firebase",
            nodes: [
              { id: "fs", label: "Firestore", detail: "real-time listeners · offline cache" },
              { id: "rules", label: "Security Rules", detail: "per-restaurant · final paid orders" },
              { id: "auth", label: "Auth", detail: "staff accounts" },
            ],
          },
        ],
        flow: [
          "The admin prints a QR code for each table; it opens that table’s ordering page.",
          "The guest browses the menu (with dish photos and sold-out items greyed out) and sends the order. If the connection drops, the order waits on the phone and sends when it’s back.",
          "The kitchen board updates instantly through a Firestore listener and keeps showing the last orders during an outage.",
          "The cashier sees each table’s bill, merged across rounds and priced from the current menu, then checks out and issues a numbered receipt.",
          "Paid orders feed the admin’s sales dashboard: best sellers, receipts and a cancelled-order log, with export.",
        ],
      },
      decisions: [
        {
          title: "Never trust the price from the phone",
          decision: "Bills are recalculated from the current menu, and orders whose prices don’t match are flagged to the cashier.",
          rationale: "The order is created on the guest’s phone and could be edited. Pricing from the menu keeps the bill honest without needing a paid server.",
        },
        {
          title: "Security in the rules, not the UI",
          decision: "Firestore rules keep each restaurant’s data separate, make paid and cancelled orders final, and only let the platform owner create restaurants.",
          rationale: "Staff screens run in the browser, so the database itself has to refuse anything a role shouldn’t do — like undoing a payment.",
        },
        {
          title: "Built for cheap phones and patchy internet",
          decision: "Used Firestore’s offline cache, queued orders during outages, and shrank dish photos to about 10–25 KB.",
          rationale: "Guests and kitchens in Myanmar often have older phones and unstable connections; the app has to keep working through short drops.",
        },
        {
          title: "Roles the owner can shape",
          decision: "Admins create their own staff roles from four permissions: kitchen, cancel, cashier and sold-out.",
          rationale: "Every restaurant splits jobs differently; fixed roles never fit everyone.",
        },
      ],
      outcomes: [
        { value: "4", label: "connected screens: guest, kitchen, cashier, admin" },
        { value: "2", label: "languages: English and Burmese" },
        { value: "$0", label: "running cost on Firebase and Vercel free plans" },
      ],
      learnings: [
        "Designing for the busiest hour shapes everything: big buttons, few steps, clear states.",
        "With no server of our own, the database rules are the security model — test them like code.",
      ],
    },
  },
  {
    slug: "nocturnal-tech-dashboard",
    title: "Nocturnal Tech Dashboard",
    kicker: "Restaurant Analytics & Forecasting",
    category: "Full-Stack",
    summary:
      "A multi-branch restaurant dashboard for sales, stock, expenses and profit, with statistical forecasting, CSV imports and role-based team access — live, in four languages.",
    year: "2026",
    role: "Solo Full-Stack Engineer",
    status: "Live",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Recharts", "Tailwind CSS"],
    highlights: [
      "Sales, demand and stock run-out forecasts for 7, 14 or 30 days, backtested against the last 14 days",
      "Five roles enforced in the database with 26 Row Level Security policies",
      "CSV import wizard with preview, row checks and one-click undo",
    ],
    links: {
      github: "https://github.com/wannthe1/nocturnal-dashboard",
      live: "https://nocturnal-dashboard.vercel.app",
    },
    image: "/projects/nocturnal-dashboard.svg",
    caseStudy: {
      problem: [
        "Small restaurant groups track sales, stock and costs across spreadsheets per branch, so owners only see profit at month end and find out about stock shortages when an item runs out.",
        "The goal was one secure place to see every branch, plan ahead from real sales history, and let each staff member see only what their job needs — without paying for an outside analytics or AI service.",
      ],
      architecture: {
        summary:
          "A Next.js 16 App Router app on Vercel. Server components and server actions talk to Supabase Postgres, where access rules live in Row Level Security policies and heavy aggregation runs as database functions. Forecasting is plain TypeScript statistics on the server.",
        layers: [
          {
            name: "Dashboard",
            nodes: [
              { id: "pages", label: "Overview · Sales · Forecast", detail: "server components" },
              { id: "ops", label: "Inventory · Expenses · Reports", detail: "server actions · CSV export" },
              { id: "team", label: "Team & Schedule", detail: "invites · shifts · attendance" },
            ],
          },
          {
            name: "Application",
            nodes: [
              { id: "forecast", label: "Forecast Engine", detail: "weekday pattern · damped trend" },
              { id: "import", label: "CSV Import", detail: "preview · validate · undo" },
              { id: "i18n", label: "i18n", detail: "EN · MY · TH · ZH" },
            ],
          },
          {
            name: "Supabase",
            nodes: [
              { id: "auth", label: "Auth & Realtime", detail: "invites · live access changes" },
              { id: "pg", label: "Postgres + RLS", detail: "15 tables · 26 policies · SQL functions" },
            ],
          },
        ],
        flow: [
          "Owners invite staff by link; each person signs in with their own account and is given one of five roles.",
          "Every query runs as that user, so Postgres Row Level Security decides which rows they can read or change.",
          "Dashboards call SQL functions that aggregate sales, expenses and monthly profit in the database.",
          "The forecast engine reads 90 days of sales, learns weekday patterns and the recent trend, and projects demand and stock run-out dates.",
          "Role changes are pushed through Supabase Realtime, so access updates without a reload.",
        ],
      },
      decisions: [
        {
          title: "Security in the database, not just the UI",
          decision: "Enforced roles with Postgres Row Level Security policies on every table.",
          rationale: "Hiding a menu item isn’t security. RLS means even a crafted request can’t read another role’s or restaurant’s data.",
        },
        {
          title: "Explainable statistics over an AI service",
          decision: "Built forecasting from weekday seasonality plus a damped trend, backtested on the last 14 days.",
          rationale: "No data leaves the app, it costs nothing to run, and the backtest error is shown to users and sets the forecast’s likely range.",
        },
        {
          title: "Reversible imports",
          decision: "Every CSV import is previewed, row-checked and recorded so it can be undone in one click.",
          rationale: "Restaurants already live in spreadsheets; a safe import path is what makes them switch.",
        },
      ],
      outcomes: [
        { value: "4", label: "languages: English, Burmese, Thai, Chinese" },
        { value: "5", label: "roles enforced by 26 RLS policies" },
        { value: "7–30", label: "day forecasts for sales, demand and stock" },
      ],
      learnings: [
        "Pushing aggregation into SQL functions kept pages fast as the data grew.",
        "A forecast people trust shows its own error, not just a line.",
      ],
    },
  },
  {
    slug: "rob-a-nest",
    title: "Rob a Nest",
    kicker: "Roblox Multiplayer Game",
    category: "Game & Product",
    summary:
      "A Roblox multiplayer game where you steal flying-creature eggs from guarded sky islands, race them home, hatch them and ride what hatches as your mount.",
    year: "2026",
    role: "Game Designer & Developer",
    status: "Live Testing",
    stack: ["Roblox Studio", "Luau", "DataStore", "Blender"],
    highlights: [
      "Core loop: steal → escape → hatch → earn → train",
      "72 creature species across 11 sky islands, each egg guarded by a Keeper",
      "Server-authoritative economy with session-locked DataStore saves",
    ],
    // Add links.play once the game is published on Roblox.
    links: {},
    image: "/projects/rob-a-nest-island.jpg",
    caseStudy: {
      problem: [
        "A progression game lives or dies on its loop: rewards that come too fast are finished in a day, too slow and players leave in minutes.",
        "Rob a Nest makes every reward a chase. Each egg is guarded by a Keeper that hunts the thief down, so the steal has to feel tense, the escape has to feel earned, and the progress it buys has to be safe from exploits and data loss.",
      ],
      architecture: {
        summary:
          "Twelve server services own the state, economy, eggs, creatures and saving. Clients only send intents through rate-limited remotes, and player profiles are saved through a session-locked DataStore layer.",
        layers: [
          {
            name: "Client",
            nodes: [
              { id: "flight", label: "Flight & Mounts", detail: "controller · animations" },
              { id: "hud", label: "HUD & Shops", detail: "intent remotes only" },
            ],
          },
          {
            name: "Server Services",
            nodes: [
              { id: "eggs", label: "Eggs & Keepers", detail: "steal · chase · restock" },
              { id: "hatch", label: "Hatching & Creatures", detail: "rarity · variants" },
              { id: "economy", label: "Economy & Training", detail: "income · wind tunnel" },
            ],
          },
          {
            name: "Persistence",
            nodes: [{ id: "ds", label: "DataStore Profiles", detail: "session lock · versioned" }],
          },
        ],
        flow: [
          "Players fly to a sky island and steal an egg from its nest; every egg rolls a weight and colour, and heavier eggs are worth more but slow you down.",
          "The island's Keeper chases the thief. A player fast enough for that island escapes; a slow one is caught and the egg goes back to the nest.",
          "Safe at home, the egg hatches into a creature that can be ridden as a flying mount or displayed on a pillar for gold every second.",
          "Gold buys training in the Wind Tunnel, and the extra speed unlocks harder islands with rarer eggs.",
          "Profiles are versioned, lock to one server session and autosave, so nothing can be duplicated or rolled back.",
        ],
      },
      decisions: [
        {
          title: "Server-authoritative economy",
          decision: "Steals, Keeper catches, hatching, income and purchases are all resolved on the server.",
          rationale: "Clients only ask; the server checks distance, cooldowns and ownership, so exploiters can't mint gold or grab eggs remotely.",
        },
        {
          title: "Speed as the progression gate",
          decision: "Each island has a recommended speed, and the Keeper scales its chase to how far below it the thief is.",
          rationale: "One number tells players where they belong, and training speed gives every hatch a clear purpose.",
        },
        {
          title: "Session-locked, versioned saves",
          decision: "Player data locks to one server, autosaves, and migrates old formats on load.",
          rationale: "Stops duplication and rollback, and let the speed system be rebalanced without wiping anyone's progress.",
        },
      ],
      outcomes: [
        { value: "72", label: "creature species across 11 sky islands" },
        { value: "12", label: "server services, all state server-side" },
        { value: "4", label: "egg colours with weight and luck rolls" },
      ],
      learnings: [
        "Balancing is data work: spreadsheets and curves before scripts.",
        "Every remote is an attack surface; validate intent, never trust client state.",
      ],
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Core",
    icon: "code",
    skills: ["TypeScript", "JavaScript", "Python", "SQL", "Java"],
  },
  {
    title: "Frontend & Mobile",
    icon: "layout",
    skills: ["Next.js", "React", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend & Data",
    icon: "database",
    skills: ["Node.js", "FastAPI", "PostgreSQL", "Supabase", "Firebase", "Prisma ORM"],
  },
  {
    title: "Infrastructure & Tools",
    icon: "server",
    skills: ["Linux / Ubuntu", "Docker", "Git", "Cisco Networking", "VirtualBox"],
  },
  {
    title: "AI / ML & Data",
    icon: "brain",
    skills: ["PyTorch", "Hugging Face", "scikit-learn", "Altair AI Studio", "Classification Models", "Neural Networks", "Data Mining", "Data Warehousing"],
  },
];

export const coursework: string[] = [
  "Software Architecture",
  "Data Warehousing",
  "Data Mining",
  "Information Assurance & Security",
];

export const education: TimelineEntry[] = [
  {
    title: "B.S. in Information Technology",
    org: "Stamford International University",
    period: "2024 — 2027 (expected)",
    badge: "Undergraduate",
    description:
      "Major in Data Science. Final-year student in Bangkok focused on software engineering, data systems and security. Relevant coursework below.",
    tags: coursework,
  },
];

export const experience: TimelineEntry[] = [
  {
    title: "Machine Learning Developer — Game Chat Moderation",
    org: "Independent Project",
    period: "2026",
    badge: "AI / ML",
    description:
      "Fine-tuned a DistilBERT model to detect toxic and scam messages in game chat, then built the API and moderator dashboard around it. Found and reduced a bias in the first version.",
    tags: ["Python", "PyTorch", "FastAPI"],
  },
  {
    title: "Full-Stack Engineer — Nocturnal Tech Dashboard",
    org: "Independent Project",
    period: "2026",
    badge: "Live",
    description:
      "Built and shipped a multi-branch restaurant analytics dashboard: statistical forecasting, CSV imports with undo, and five staff roles enforced with Postgres Row Level Security.",
    tags: ["Next.js", "Supabase", "PostgreSQL"],
  },
  {
    title: "Developer — TableOrder MM",
    org: "Team Project",
    period: "2026",
    badge: "Live",
    description:
      "Built a QR table-ordering system with a teammate: real-time orders from table to kitchen to cashier, tamper-proof billing, staff roles and a sales dashboard, in English and Burmese.",
    tags: ["Next.js", "Firestore", "Firebase Auth"],
  },
  {
    title: "Game Designer & Developer — Rob a Nest",
    org: "Roblox",
    period: "2026",
    badge: "Game",
    description:
      "Designed and built the full progression loop, server-authoritative economy and persistence layer for a multiplayer game.",
    tags: ["Luau", "Game Design"],
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    prev: projects[(i - 1 + n) % n],
    next: projects[(i + 1) % n],
  };
}
