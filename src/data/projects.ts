import type { MinorProject, Project } from "./types";

/**
 * Featured projects, in display order.
 *
 * Audit (Dec 2026):
 * - MEMORA and APJ Tour Travel: public repositories and live sites checked → "verified".
 *   APJ updated Dec 2026 after the CMS & CRM release (D:\apjtravel).
 * - Hell House Money: audited from local source (D:\jajan_furkon) and the live site → "verified".
 * - Hitungin: built in this workspace (D:\Chai Money Engine), live site and public repo checked → "verified".
 * - Kilas Chat: built in this workspace (D:\Chai Money Engine\kilas-chat), live site and public repo checked → "verified".
 * - Mochi Notes: audited from the local source code (D:\notes) → "verified", status in development.
 * - USAKU, NetBoost, KIDORA, ChaiFit, Jadwal Piket: audited from local source and READMEs;
 *   device screenshots from D:\Debug-Portfolio-Apps (cleaned, personal data excluded) → "verified".
 */
export const projects: Project[] = [
  {
    slug: "memora",
    name: "MEMORA",
    tagline: "A shared world of memories, as a walkable 3D museum",
    category: "3D web platform",
    status: "live",
    verification: "verified",
    summary:
      "A cozy low-poly 3D museum in the browser where people display their photographs and explore memories together — built with React Three Fiber and deployed on Cloudflare.",
    overview:
      "MEMORA turns a photo collection into a place you can walk through. Visitors spawn in a lobby and move between themed rooms — a main gallery, a timeline hall and a memory garden — and can walk up to any photograph to inspect it and read its story.",
    problem:
      "Photo albums and social feeds are flat: memories become an endless scroll with little sense of time, place or story. Sharing a meaningful collection — a relationship, a family, an event — deserves something more intentional.",
    solution:
      "A real-time 3D environment that runs in any modern browser, on desktop and touch devices. Photos and their titles, years and stories are managed outside the code, so the owner can curate the museum without redeploying.",
    architecture: [
      { name: "App shell", detail: "Next.js App Router; the 3D world is a client-only boundary loaded dynamically with a boot screen." },
      { name: "3D world", detail: "React Three Fiber scene graph over Three.js: rooms, lighting, a custom collision system and an interaction system — no physics engine, to keep the bundle small." },
      { name: "State", detail: "Zustand for UI state and persisted settings (sensitivity, invert Y, camera distance, graphics quality)." },
      { name: "Content", detail: "Google sign-in restricted to an allow-list; photos come from a shared Google Drive folder, with titles, years and stories kept in a Google Sheet. No database." },
      { name: "Hosting", detail: "Cloudflare Workers via the OpenNext adapter." },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript (strict)",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "Zustand",
      "Zod",
      "Tailwind CSS 4",
      "Vitest",
      "Cloudflare Workers",
    ],
    features: [
      "Join a world by its unique keyword — a memory museum or a wedding experience",
      "Explorable museum: entrance lobby, main memory gallery, timeline hall and memory garden",
      "Desktop controls (WASD, mouse look, run, jump, interact, zoom) and touch controls (virtual stick, drag-to-look)",
      "Walk up to any photograph and inspect it with its story",
      "Graphics-quality presets that adjust resolution and shadows",
      "Persistent player settings, plus a developer view of collision volumes",
      "Private photo management through Google sign-in with an email allow-list",
      "Unit tests for the pure game systems",
    ],
    screenshots: [
      {
        src: "/projects/memora.webp",
        alt: "MEMORA landing screen: the 3D museum lobby behind a 'Join World' prompt",
        width: 1440,
        height: 900,
      },
    ],
    liveUrl: "https://memora.muhammad0chairul.workers.dev/",
    repoUrl: "https://github.com/ChaiDevelopment/memoria",
    statusNote:
      "Live and in active development. The live site already offers keyword-based worlds and owner sign-in; the repository documents the 3D foundation as Phase 1, with later phases (such as multiplayer) still planned.",
  },
  {
    slug: "apj-tour-travel",
    name: "APJ Tour Travel",
    tagline: "A travel agency website with its own CMS and CRM",
    category: "Business website · CMS & CRM",
    status: "live",
    verification: "verified",
    summary:
      "A cinematic website for a tour and travel agency with a custom admin panel: the team edits every page through a CMS and follows each trip request from first message to post-trip review in a built-in CRM. Runs on Cloudflare Workers with a D1 database.",
    overview:
      "Visitors browse destinations, tour packages and travel journal articles, then send a trip request or start a WhatsApp chat. Behind the site, a non-technical team manages the content, works every request through a sales pipeline and publishes moderated customer reviews, without needing a developer.",
    problem:
      "The first version was a static site, so every content change went through a developer. Trip requests arrived on WhatsApp with no record, leads were easy to miss, and customers had no way to see whether their request was being handled.",
    solution:
      "I added a role-based admin panel on top of the existing site. The CMS drives the homepage banner, destinations, packages, articles, media and testimonials. Every web trip request becomes a CRM lead with a status pipeline, activity log and follow-up reminders, and the customer gets a private link to track progress. The public homepage stayed identical through the migration because the database was seeded with the existing content.",
    architecture: [
      { name: "Frontend", detail: "Next.js 16 App Router with TypeScript, Tailwind CSS 4 and Framer Motion for restrained motion." },
      { name: "Backend", detail: "Server Components and Server Actions; no separate API server. Content is rendered on request from the database." },
      { name: "Data", detail: "Cloudflare D1 (SQLite) with versioned SQL migrations; a seed migration carries the original site content into production." },
      { name: "Auth", detail: "Owner and Staff roles, PBKDF2 password hashing, HTTP-only session cookies and login rate limiting." },
      { name: "Privacy", detail: "Customer status pages use random 128-bit tokens, are excluded from search engines and expose only a first name and trip status." },
      { name: "Hosting", detail: "Cloudflare Workers through the OpenNext adapter, with Cloudflare Images for image optimisation and a tagged rollback point before each major release." },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Cloudflare D1", "OpenNext", "Cloudflare Workers"],
    features: [
      "CMS for the homepage banner, destinations, packages, articles, media and testimonials, with draft and publish states",
      "CRM pipeline from New to Contacted, Proposal, Won and Completed, with an activity log and follow-up reminders",
      "Trip request form that creates the contact and lead automatically",
      "Private status page so customers can track their own request",
      "Customer reviews with rating and photo, moderated before they appear",
      "WhatsApp click tracking and calls to action across the site",
      "Owner and Staff accounts with role-based access",
      "Canonical URLs, Open Graph metadata, sitemap and robots.txt",
    ],
    screenshots: [
      {
        src: "/projects/apj-tour-travel.webp",
        alt: "APJ Tour Travel home page with a Raja Ampat hero image and WhatsApp consultation button",
        width: 1440,
        height: 900,
      },
    ],
    liveUrl: "https://apj-tour-travel.muhammad0chairul.workers.dev/",
    repoUrl: "https://github.com/ChaiDevelopment/apj",
    statusNote: "Live on a Cloudflare Workers subdomain and in daily use by the agency team. A custom domain can be attached later.",
  },
  {
    slug: "hell-house-money",
    name: "Hell House Money",
    tagline: "Family pocket money with an honest ledger and an AI money mentor",
    category: "Full-stack web application",
    status: "live",
    verification: "verified",
    summary:
      "A private family web app for managing a child's pocket money and teaching financial habits: contributions, spending, savings goals and challenges, with an AI mentor that can only talk about verified numbers.",
    overview:
      "Several family members contribute to a child's monthly pocket money. The app makes every rupiah traceable: contributions are verified before they count, the child records spending and saves toward goals, and an AI mentor helps them think through purchases. Balances are virtual records for learning — no real money moves.",
    problem:
      "When several people chip in to one child's allowance, it quickly becomes unclear who has paid, what was spent and how much is left. Children also rarely get a safe way to practise budgeting and saving with real feedback.",
    solution:
      "A ledger-based system where balances are always derived from transactions and the database itself enforces the rules, with role-based access for the admin, contributors and the child, and an AI mentor fenced in by deterministic checks.",
    architecture: [
      { name: "Frontend", detail: "React 19 single-page app with TypeScript, Vite, Tailwind CSS 4, TanStack Query and Recharts." },
      { name: "API", detail: "One Cloudflare Worker running Hono with Zod validation on every input; the SPA is served as Workers static assets." },
      { name: "Database", detail: "Cloudflare D1 (SQLite). Triggers enforce the invariants: no overdraft, no over-payment of a plan, immutable ledger and audit rows. Multi-row changes run in one atomic batch." },
      { name: "Money model", detail: "Ledger instead of a balance column; integer rupiah only; plans are kept separate from money received; idempotency keys stop duplicate submissions." },
      { name: "AI mentor", detail: "Gemini called server-side only. It receives figures computed by the finance engine; structured JSON replies are validated, and any reply that invents numbers or claims an action is replaced by a deterministic fallback. The AI has no tools." },
      { name: "Security", detail: "PBKDF2 password hashing, hashed opaque session tokens in __Host- cookies, login rate limiting and lockout, origin checks, CSP headers and an append-only audit log." },
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "TanStack Query", "Recharts", "Hono", "Zod", "Cloudflare Workers", "Cloudflare D1", "Gemini API", "Vitest"],
    features: [
      "Role-based access for admin, contributors and the child, enforced on the server",
      "Contribution tracking with verification before money counts",
      "Spending records, savings goals, deposits and withdrawals",
      "Savings challenges and purchase requests that need approval",
      "AI mentor chat with guardrails, rate limits and token usage tracking",
      "Weekly AI insights and reports with charts",
      "Append-only audit log of every change",
      "71 integration tests running the real API against real migrations",
    ],
    screenshots: [
      { src: "/projects/hell-house-money.webp", alt: "Hell House Money sign-in page for the family pocket-money app", width: 1760, height: 1100 },
    ],
    liveUrl: "https://jajan-furkon.muhammad0chairul.workers.dev/",
    statusNote:
      "Live. Access requires an account, so the public link shows only the sign-in page. The source code is private.",
  },
  {
    slug: "hitungin",
    name: "Hitungin",
    tagline: "Free everyday money calculators for Indonesians",
    category: "Web tools · static site",
    status: "live",
    verification: "verified",
    summary:
      "A fast, mobile-first collection of seven free calculators for everyday Indonesian money questions — bill splitting, discounts, seller profit, take-home pay, holiday allowance (THR), zakat and loan interest — deployed on Cloudflare Workers.",
    overview:
      "Hitungin answers the money questions people search for every day, in plain Indonesian and without sign-up. Each calculator lives on its own search-friendly page, explains its formula and assumptions, and lets visitors share the result straight to a WhatsApp group.",
    problem:
      "Everyday money maths is easy to get wrong: stacked discounts that look bigger than they are, marketplace fees that quietly eat a seller's margin, flat loan rates that hide the real cost, and group bills split evenly even when orders differ.",
    solution:
      "A dependency-free static site where all calculations run in the visitor's browser, so no figures ever leave the device. A small Python build script assembles every page from shared layout, styles and helpers, and generates clean URLs, canonical tags and the sitemap.",
    architecture: [
      { name: "Pages", detail: "Hand-written HTML fragments per calculator, wrapped by a Python build script into full pages with SEO metadata, breadcrumbs, cross-links and a 404 page." },
      { name: "Logic", detail: "Vanilla JavaScript with a shared helper for rupiah formatting, live recalculation, clipboard and WhatsApp sharing — no framework, no tracking." },
      { name: "Calculations", detail: "Item-level bill splitting with proportional tax, service and vouchers; stacked discounts and capped cashback; seller margin and recommended price; progressive PPh 21 with PTKP and BPJS caps; proportional THR; zakat nisab checks; flat vs annuity loans with the effective rate solved by bisection." },
      { name: "Hosting", detail: "Cloudflare Workers static assets with clean URLs, deployed with Wrangler." },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Python (build script)", "Cloudflare Workers", "Wrangler"],
    features: [
      "Bill splitter: assign each item to the people who shared it, with tax, service, delivery and voucher split fairly",
      "Discount and cashback calculator that shows the real saving of stacked promotions",
      "Seller profit calculator with marketplace fees, cost of goods, ads and a recommended selling price",
      "Take-home pay estimate with BPJS deductions and annualised PPh 21 by PTKP status",
      "THR, zakat (income, wealth and fitrah) and loan calculators with the true effective interest rate",
      "Results shareable to WhatsApp or copied in one tap",
      "All calculations run on the device — nothing is stored or sent",
      "Each tool explains its formula and assumptions, with a clear estimate disclaimer",
    ],
    screenshots: [
      { src: "/projects/hitungin-cover.webp", alt: "Hitungin home page listing seven free money calculators", width: 1440, height: 900 },
      { src: "/projects/hitungin-seller.webp", alt: "Seller profit calculator showing net profit per order after marketplace fees", width: 1440, height: 900 },
      { src: "/projects/hitungin-patungan.webp", alt: "Bill-splitting calculator with people and shared order items", width: 1440, height: 900 },
      { src: "/projects/hitungin-mobile.webp", alt: "Bill-splitting calculator on a phone", width: 600, height: 1298 },
    ],
    liveUrl: "https://hitungin.muhammad0chairul.workers.dev/",
    repoUrl: "https://github.com/ChaiDevelopment/cme",
    statusNote:
      "Live on a Cloudflare Workers subdomain. Results are estimates; tax and contribution caps should be checked against the latest official figures. No ads or analytics are installed.",
  },
  {
    slug: "kilas-chat",
    name: "Kilas Chat",
    tagline: "A playful year-in-review for your WhatsApp chats — computed entirely on your phone",
    category: "Progressive web app",
    status: "live",
    verification: "verified",
    summary:
      "Turns a WhatsApp chat export into a story-style recap — who talks the most, who replies fastest, the busiest hour, streaks, favourite emoji and words — with a shareable story card. Nothing is uploaded: every message is parsed and analysed in the browser.",
    overview:
      "Kilas Chat answers the questions every friend group and couple jokes about: who is the chattiest, who always replies first, who is up at 2 a.m. The visitor exports a chat from WhatsApp, opens it in Kilas Chat and gets a 14-slide recap they can tap through and share as a story-sized image.",
    problem:
      "Chat recaps are fun and highly shareable, but a chat history is deeply private — people should not have to upload it to someone else's server to see their stats. WhatsApp exports are also messy: formats differ between Android and iPhone, languages, date orders and 12/24-hour clocks.",
    solution:
      "A dependency-free progressive web app that does all the work on the device. A robust parser handles the export variants, a stats engine computes the recap in a single pass, and a canvas renderer draws the share card locally. Installed on Android, it registers as a share target, so users can send an export straight from WhatsApp's share sheet.",
    architecture: [
      { name: "Parser", detail: "Reads Android and iPhone exports in Indonesian and English: bracketed and dashed timestamps, seconds, AM/PM with narrow no-break spaces, multi-line messages, media placeholders, deleted and edited messages, and hidden-direction-mark system lines. Day/month order is inferred from the data, falling back to the order with the fewest backwards time jumps." },
      { name: "ZIP reader", detail: "A minimal ZIP reader for iPhone exports that locates _chat.txt through the central directory and inflates it with the browser's native DecompressionStream." },
      { name: "Stats engine", detail: "One pass over the messages: per-person counts, median reply time, conversation starters after six quiet hours, night-owl messages, hourly and weekday histograms, longest daily streak, emoji and word frequencies with stop-word filtering, and a distinctiveness score for each person's signature word." },
      { name: "Presentation", detail: "Vanilla JavaScript story player with progress bars, and a 1080×1920 share card drawn on a canvas that shows only aggregate numbers, never message text." },
      { name: "PWA", detail: "Web app manifest with a Web Share Target; the service worker stores the shared file in Cache Storage and hands it to the page, and caches the app for offline use." },
      { name: "Hosting", detail: "Static assets on Cloudflare Workers, deployed with Wrangler." },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Canvas API", "Service Worker", "Web Share Target", "DecompressionStream", "Node.js (tests)", "Cloudflare Workers"],
    features: [
      "Story-style recap: total messages, chattiest person, fastest replier, conversation starter and night owl",
      "Busiest hour chart, busiest day, favourite weekday and longest daily streak",
      "Favourite emoji, most-used words and each person's signature word",
      "Laugh meter and fun counters (sorry, thank you, love, 'otw', deleted messages)",
      "Shareable 1080×1920 story card with aggregate numbers only",
      "Works with Android .txt and iPhone .zip exports, in Indonesian and English",
      "Installable PWA that appears in Android's share sheet, and works offline",
      "Try-it demo with a fictional chat; no sign-up, no uploads, no analytics",
      "Parser test suite with fictional fixtures, including a 200,000-message performance check",
    ],
    screenshots: [
      { src: "/projects/kilas-chat-cover.webp", alt: "Three Kilas Chat story slides: chattiest person, busiest hour and the shareable recap card", width: 1440, height: 900 },
      { src: "/projects/kilas-chat-home.webp", alt: "Kilas Chat landing page with the file picker, demo button and privacy note", width: 1440, height: 900 },
      { src: "/projects/kilas-chat-bawel.webp", alt: "Story slide ranking the chattiest people in a demo chat", width: 600, height: 1298 },
      { src: "/projects/kilas-chat-jam.webp", alt: "Story slide with a 24-hour chart of the busiest chat hour", width: 600, height: 1298 },
      { src: "/projects/kilas-chat-kartu.webp", alt: "Final slide with the shareable story card and share buttons", width: 600, height: 1298 },
    ],
    liveUrl: "https://kilas-chat.muhammad0chairul.workers.dev/",
    repoUrl: "https://github.com/ChaiDevelopment/kilas-chat",
    statusNote:
      "Live on a Cloudflare Workers subdomain. Tested with fictional chat fixtures in several export formats and in desktop and mobile browsers; testing with real phone exports and the Android share-sheet flow on a device is still to do. Screenshots use the built-in fictional demo chat.",
  },
  {
    slug: "mochi-notes",
    name: "Mochi Notes",
    tagline: "A cozy all-in-one productivity companion for Android",
    category: "Android application",
    status: "in-development",
    verification: "verified",
    summary:
      "A native Android app that brings notes, planner, journal, habits and personal finance together, with home-screen widgets, reminders and an AI companion. All data stays in local storage on the device. Built in Kotlin with Jetpack Compose.",
    overview:
      "Mochi Notes replaces a handful of separate apps — notes, planner, journal, habit tracker and money manager — with one friendly, kawaii-styled app. A companion character greets you on the home screen, nudges you about the day and can chat, with or without an internet connection.",
    problem:
      "Personal organisation is usually split across several apps that don't talk to each other: tasks in one, spending in another, thoughts in a third. Switching between them makes it easy to lose track of plans, money and moods.",
    solution:
      "One app with connected modules on a single local database: every note, task, journal entry and transaction is stored on the device itself, with no account and no server. Home-screen widgets and reminders keep it one tap away, and the companion character runs on-device.",
    architecture: [
      { name: "UI", detail: "Jetpack Compose with Material 3 and Navigation Compose; multiple colour themes (light and dark) and an in-app theme studio." },
      { name: "Data", detail: "Room database with exported schemas, repositories per feature, and DataStore for preferences." },
      { name: "Background work", detail: "WorkManager jobs for daily maintenance, day briefs, journal check-ins, calendar watching and backup sync; exact-alarm reminders." },
      { name: "Widgets", detail: "Glance app widgets: quick add, daily overview, checklist, sticky note, habits, money, savings goal and companion." },
      { name: "Companion", detail: "An on-device chat brain that works fully offline." },
      { name: "On-device ML", detail: "ML Kit text recognition reads receipts offline; the Latin model is bundled." },
      { name: "Backup & export", detail: "JSON backup and import, a readable notes copy, and money exports to Excel (.xlsx) and CSV — saved as files the user picks through the system file picker. No account or server involved." },
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Room",
      "DataStore",
      "WorkManager",
      "Glance widgets",
      "ML Kit",
      "Roborazzi",
    ],
    features: [
      "Notes with checklists, tags, pinning, favourites and archive",
      "Planner with daily tasks, schedules and carry-over of unfinished items",
      "Journal with daily mood, gratitude prompts and moments",
      "Habit tracker with streaks",
      "Money manager: daily spending, budgets, savings goals, bills, debts, calendar, statistics and saving challenges",
      "Receipt scanning with on-device text recognition",
      "Eight home-screen widgets built with Glance",
      "Reminders and daily nudges from the companion",
      "Companion chat that runs fully offline on the device",
      "Lock for notes and finances using the device's biometric or screen lock",
      "Local backup and import, plus Excel/CSV export of money data",
      "Private by design: all data stays in local storage — no account, no server, no cloud sync",
      "Theme studio with several colour palettes and companion costumes",
      "230 automated unit and screenshot tests (Robolectric + Roborazzi)",
    ],
    screenshots: [
      { src: "/projects/mochi-notes-cover.webp", alt: "Mochi Notes screens: home, notes, planner and money manager", width: 1600, height: 900 },
      { src: "/projects/mochi-home-strawberry.webp", alt: "Mochi Notes home screen with the companion's greeting, quick capture and today's tasks", width: 600, height: 1290 },
      { src: "/projects/mochi-notes-butter.webp", alt: "Notes screen with colourful note cards, filters and tags", width: 600, height: 1290 },
      { src: "/projects/mochi-editor.webp", alt: "Note editor with a checklist and formatting toolbar", width: 600, height: 1290 },
      { src: "/projects/mochi-planner-matcha.webp", alt: "Planner with a week strip, carried-over tasks and today's schedule in the matcha theme", width: 600, height: 1290 },
      { src: "/projects/mochi-journal-cocoa-dark.webp", alt: "Journal in a dark theme with mood picker and gratitude list", width: 600, height: 1290 },
      { src: "/projects/mochi-budget.webp", alt: "Money manager with savings balance, daily budget and weekly spending chart", width: 600, height: 1290 },
      { src: "/projects/mochi-money-goals.webp", alt: "Savings goals with progress rings", width: 600, height: 1290 },
      { src: "/projects/mochi-habits.webp", alt: "Habit tracker with weekly streaks", width: 600, height: 1290 },
      { src: "/projects/mochi-e2e-chat.webp", alt: "Chat with the companion character Kumo", width: 600, height: 1290 },
      { src: "/projects/mochi-studio.webp", alt: "Theme studio with colour palettes and font options", width: 600, height: 1290 },
    ],
    statusNote:
      "In active development and tested on a physical Android device. All user data is stored locally on the device. The source code is private (no public repository) and the app is not yet published on Google Play. Screenshots are rendered from automated screenshot tests with sample data.",
  },
  {
    slug: "usaku",
    name: "USAKU",
    tagline: "Your business, understood — a business operating system for SMEs",
    category: "Business intelligence platform",
    status: "in-development",
    verification: "verified",
    summary:
      "An ERP, POS and business intelligence app for Indonesian SMEs, on the web and Android: real cost of goods, multi-branch stock, profit and loss, and an AI assistant on the Claude API. Plus an enterprise dashboard redesign.",
    overview:
      "USAKU (Usaha + Aku) helps a business owner understand their business from its actual numbers. The first version is a working full-stack product — API, database, analytics and an Android app. The second version redesigns it as a role-based \"business operating system\" for larger organisations, with a dashboard per role and an AI command center.",
    problem:
      "Many SMEs price products by feel and track stock in notebooks or scattered spreadsheets. They often do not know their real margin, their break-even point or when to restock — and generic accounting tools don't explain what the numbers mean.",
    solution:
      "Compute the figures correctly from transactions — moving-average cost of goods, real gross and net profit, break-even and stock forecasts — and present them per role, with an AI assistant that answers from the business's own data instead of guesses.",
    architecture: [
      { name: "v1 backend", detail: "NestJS 11 REST API with Prisma and PostgreSQL: POS, multi-branch stock, analytics, financial formulas (moving-average COGS, profit and loss, break-even, cash, health score) and owner/manager/cashier roles." },
      { name: "v1 app", detail: "React 18 + TypeScript + Vite + Tailwind + Recharts, packaged with Capacitor 7 into an Android APK." },
      { name: "v1 demo data", detail: "90 days of transactions generated through the real backend services, so COGS snapshots and stock movements behave like real use." },
      { name: "v2 frontend", detail: "React + TypeScript + Vite enterprise dashboard: role-based navigation and widgets, command palette, dark and light design tokens, table view for every chart." },
      { name: "AI", detail: "v1: an AI business assistant on the Claude API with 20 read-only tools, so it can look up data but never change it. v2: AI recommendation and approval flows designed in the UI, backend integration planned." },
    ],
    stack: ["NestJS 11", "Prisma", "PostgreSQL", "React 18", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Capacitor 7", "Claude API"],
    features: [
      "Point of sale and multi-branch stock management",
      "Automatic cost of goods (HPP) with moving-average inventory valuation",
      "Profit and loss reports, product analysis and margin targets",
      "Break-even point calculation and business simulation",
      "Stock prediction and low-stock alerts",
      "AI business assistant on the Claude API with 20 read-only tools (v1)",
      "Role-based access: owner, manager and cashier in v1; seven roles in v2",
      "Per-role dashboards with KPI cards, business-health score and cash-flow charts (v2)",
      "Accessible UI: keyboard shortcuts, focus management, table view for every chart (v2)",
      "53 of 53 unit and end-to-end tests passing (v1)",
    ],
    screenshots: [
      { src: "/projects/usaku-owner.webp", alt: "USAKU owner dashboard with revenue, expenses, business-health score and cash-flow chart (sample data)", width: 1440, height: 900 },
      { src: "/projects/usaku-finance.webp", alt: "USAKU finance manager dashboard (sample data)", width: 1440, height: 900 },
      { src: "/projects/usaku-operations.webp", alt: "USAKU operations dashboard with AI insights and activity feed (sample data)", width: 1440, height: 900 },
      { src: "/projects/usaku-sales.webp", alt: "USAKU sales dashboard with pipeline and AI insights (sample data)", width: 1440, height: 900 },
      { src: "/projects/usaku-login.webp", alt: "USAKU sign-in page with demo accounts", width: 1440, height: 900 },
    ],
    statusNote:
      "In development. Version 1 runs end to end locally with a backend and an Android build; version 2 is a frontend redesign running on clearly labelled fictional sample data, with the backend still to be connected. Source code is private.",
  },
  {
    slug: "netboost",
    name: "NetBoost",
    tagline: "Every millisecond matters — network intelligence for mobile gaming",
    category: "Android application",
    status: "in-development",
    verification: "verified",
    summary:
      "An Android app that measures the real quality of a mobile-data connection while you play — latency, jitter, packet loss and radio signal — detects instability, explains likely causes and suggests practical actions.",
    overview:
      "NetBoost applies an IT-support mindset to the phone: measure first, then explain. It monitors the connection during gaming sessions, reads LTE/5G signal details where the device exposes them, and keeps a history of sessions to compare over time.",
    problem:
      "When a mobile game lags, players can't tell whether the cause is the signal, the network or the server — and many \"booster\" apps promise lower ping they cannot actually deliver.",
    solution:
      "Honest measurement instead of promises: real probes and radio readings, a stability score built only from measured data, and clear statements about what an app can and cannot change. When nothing has been measured, the app says so instead of inventing values.",
    architecture: [
      { name: "UI", detail: "Jetpack Compose with Material 3 and Navigation Compose: Home, Gaming, Monitor, Signal, History and Settings." },
      { name: "Measurement", detail: "TCP/HTTPS probes to configurable endpoints, optionally bound to mobile data; a foreground service keeps monitoring during gaming sessions." },
      { name: "Signal", detail: "Android telephony APIs for radio technology (LTE, 5G NSA/SA), RSRP, RSRQ and SINR when the device reports them." },
      { name: "Game detection", detail: "Optional automatic start and stop for selected games through Android usage events." },
      { name: "Data", detail: "Room database for sessions and samples, DataStore for settings, Hilt for dependency injection." },
      { name: "Privacy", detail: "No backend, no VPN, no root. Everything stays on the device; it never reads cell identifiers, location or account data." },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Hilt", "Room", "DataStore", "Coroutines", "Foreground service"],
    features: [
      "Stability score from measured latency, jitter and packet loss",
      "Gaming mode with manual start or automatic game detection",
      "Live monitor with real-time charts and per-endpoint results",
      "Signal page: LTE / 5G technology, RSRP, RSRQ, SINR and connection drops",
      "Session history with averages, comparison charts and per-session diagnostics",
      "Exportable network log",
      "Monitoring profiles (balanced, battery saver, performance) and custom endpoints",
      "Fully on-device: no account, no server, no data collection",
    ],
    screenshots: [
      { src: "/projects/netboost-cover.webp", alt: "NetBoost screens: home, signal, history and gaming", width: 1600, height: 900 },
      { src: "/projects/netboost-launch.webp", alt: "NetBoost home screen with stability score and connection status", width: 600, height: 1218 },
      { src: "/projects/netboost-gaming.webp", alt: "Gaming screen with session control and automatic game detection", width: 600, height: 1218 },
      { src: "/projects/netboost-signal.webp", alt: "Signal screen showing LTE radio technology and RSRP, RSRQ and RSSNR values", width: 600, height: 1218 },
      { src: "/projects/netboost-history.webp", alt: "History screen with session comparison and stability score charts", width: 600, height: 1218 },
      { src: "/projects/netboost-settings.webp", alt: "Settings with monitoring profiles and measurement endpoints", width: 600, height: 1218 },
    ],
    statusNote:
      "In development. Debug and signed release builds exist, and the app has been tested on a physical Android phone with no crashes. Not yet published on Google Play; source code is private.",
  },
  {
    slug: "kidora",
    name: "KIDORA",
    tagline: "Learn, play and grow — an Indonesian learning app for ages 4–6",
    category: "Educational Android application",
    status: "in-development",
    verification: "verified",
    summary:
      "An Indonesian-language learning app for young children: structured lessons that work offline, educational games, stories, a child-safe AI tutor and a parent dashboard — built natively in Kotlin with a Supabase backend.",
    overview:
      "KIDORA guides children aged 4 to 6 through six learning worlds — language, maths, knowledge, logic, creativity and character — with a friendly mascot, short activities, games and rewards. Parents get a protected area with real progress, screen-time limits and AI controls.",
    problem:
      "Many apps for young children are built around ads and endless content rather than learning, are not designed for small hands, and rarely give parents an honest view of what their child has actually learned.",
    solution:
      "Short, structured activities that run fully offline, an on-device learning engine that adapts difficulty transparently, and AI features only through a secured backend with layered child-safety checks and quotas.",
    architecture: [
      { name: "App", detail: "Kotlin and Jetpack Compose in a layered structure (core, data, domain, feature) with Hilt, Room, DataStore and WorkManager." },
      { name: "Learning engine", detail: "Deterministic scoring, local progress, mastery tracking (Bayesian knowledge tracing), spaced review and an adaptive learning path — all on the device, no AI needed." },
      { name: "Content", detail: "A validated content pack built from source files: 92 lessons and 584 activities, available offline." },
      { name: "Backend", detail: "Supabase: PostgreSQL with row-level security, SQL functions and Deno/TypeScript Edge Functions for sync, accounts and AI." },
      { name: "AI tutor", detail: "Gemini and Groq behind Edge Functions with routing, fallback, child-safety validation, quotas and usage tracking. No AI keys in the app." },
      { name: "Monetisation", detail: "Freemium with Google Play Billing; entitlements are checked on the server." },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Retrofit", "Supabase", "PostgreSQL", "Deno", "Gemini API", "Groq", "Google Play Billing", "Robolectric"],
    features: [
      "Six learning worlds with 92 lessons and 584 activities, all available offline",
      "11 educational games, each with three difficulty levels",
      "Creativity tools: colouring, free drawing, shapes, music and story making",
      "Indonesian text-to-speech for instructions, questions and stories",
      "Rewards: stars, badges and collectible companions",
      "\"Tanya Kiko\" AI tutor with layered child-safety checks and daily quotas",
      "PIN-protected parent area with real progress, mastery insights and screen-time limits",
      "Adaptive learning path and spaced review computed on the device",
    ],
    screenshots: [
      { src: "/projects/kidora-cover.webp", alt: "KIDORA screens: learning worlds, games and rewards", width: 1600, height: 900 },
      { src: "/projects/kidora-belajar.webp", alt: "Learning worlds with progress per world", width: 600, height: 1218 },
      { src: "/projects/kidora-main.webp", alt: "Games screen with recently played and all games", width: 600, height: 1218 },
      { src: "/projects/kidora-hadiah.webp", alt: "Rewards screen with stars, badges, companions and world progress", width: 600, height: 1218 },
      { src: "/projects/kidora-belajar-bawah.webp", alt: "More learning worlds: knowledge, logic, creativity and character", width: 600, height: 1218 },
    ],
    statusNote:
      "In development. The Android app and backend are complete and covered by automated tests, the backend is deployed, and the app has been run on a physical Android phone with no crashes. Not yet published on Google Play; source code is private.",
  },
  {
    slug: "chaifit",
    name: "ChaiFit",
    tagline: "An offline-first AI gym personal trainer for Android",
    category: "Android application",
    status: "in-development",
    verification: "verified",
    summary:
      "A gym training app that plans push/pull/legs programmes, prescribes progression set by set, tracks recovery and connects to Health Connect and a smartwatch over Bluetooth — with an offline coach and an optional AI coach.",
    overview:
      "ChaiFit acts as a personal trainer in your pocket: it builds the week's programme, suggests the weight and reps to aim for, logs every set, detects personal records and reads sleep, heart rate and steps to judge how ready you are to train.",
    problem:
      "Most people training alone don't know when to add weight, when to rest, or whether they are actually progressing — and their data is split between a workout log, a health app and a smartwatch.",
    solution:
      "Rule-based engines for progression, recovery and analytics that work fully offline, combined with health data from Health Connect and live heart rate read directly from the watch, plus an optional AI coach for questions.",
    architecture: [
      { name: "App", detail: "Kotlin, Jetpack Compose and Material 3 with MVVM, Room, DataStore, Coroutines/StateFlow and Navigation Compose." },
      { name: "Training engines", detail: "Progression (double progression, calibration, warm-ups), recovery, analytics (volume per muscle, stagnation, consistency) and an offline coach." },
      { name: "Health Connect", detail: "Reads sleep, heart rate, HRV, steps and body measurements; writes finished workouts with per-set segments." },
      { name: "Smartwatch", detail: "Listen-only Bluetooth LE link to the HAYLOU Solar Ultra, built by reverse-engineering its BLE protocol from packet captures: live heart rate, workout summaries, per-minute timelines and GPS tracks." },
      { name: "AI coach", detail: "Optional; works with the user's own Claude or Groq key. Without a key, the rule-based coach answers from local data." },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "DataStore", "Health Connect", "Bluetooth LE", "Coroutines"],
    features: [
      "Push / pull / legs programmes from 3 to 6 days, with a 49-exercise library",
      "Set-by-set prescription with double progression and warm-up sets",
      "Rest timer with a foreground countdown notification",
      "Personal-record detection and weekly training reports",
      "Readiness check-in that factors in sleep, resting heart rate and HRV",
      "Health Connect sync in both directions",
      "Reverse-engineered HAYLOU Solar Ultra BLE protocol: live heart rate, workout summaries, per-minute timelines and GPS tracks",
      "Offline rule-based coach, with an optional AI coach",
    ],
    screenshots: [
      { src: "/projects/chaifit-cover.webp", alt: "ChaiFit weekly workout programme screen", width: 1600, height: 900 },
    ],
    statusNote:
      "In development and used on a physical Android phone. Screens with personal health data are left out of this page on purpose. Not published on Google Play; source code is private.",
  },
  {
    slug: "jadwal-piket",
    name: "Jadwal Piket",
    tagline: "Shift schedules and activity reports for an IT support team",
    category: "Android application · internal tool",
    status: "in-development",
    verification: "verified",
    summary:
      "A native Android app for an IT support team: read the shift roster from Google Sheets, get shift notifications, log daily work activities and send reports to a separate spreadsheet or export them to Excel.",
    overview:
      "Built from day-to-day IT support work. The team's shift roster lives in a shared Google Sheet; this app turns it into a personal calendar with reminders, and replaces manual activity notes with a structured log that can be reported in one tap.",
    problem:
      "Shift rosters in a spreadsheet are hard to read on a phone, it's easy to miss a schedule change, and daily activity reports end up written by hand at the end of a shift.",
    solution:
      "Sync the roster automatically, show the next shifts at a glance with notifications, and record activities as they happen — stored on the device first, then sent to the report spreadsheet when online.",
    architecture: [
      { name: "App", detail: "Kotlin, Jetpack Compose and Material 3 with a custom light/dark design system, MVVM and Hilt." },
      { name: "Data", detail: "Room for the schedule and activities, DataStore for settings; offline-first with a queue for unsent reports." },
      { name: "Google Sheets", detail: "Sheets API v4 through Retrofit/OkHttp: a read-only roster and a separate report spreadsheet, with OAuth through Google Identity Services and no secrets in the app." },
      { name: "Background work", detail: "WorkManager for sync and report retries, AlarmManager for shift notifications." },
      { name: "Tests", detail: "Unit, integration and UI smoke tests with Robolectric." },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Hilt", "Room", "DataStore", "WorkManager", "Retrofit", "Google Sheets API", "OAuth"],
    features: [
      "Home screen with today's shift, a countdown and the next seven days",
      "Monthly shift calendar with a legend and counts per shift type",
      "Daily activity log with search, filters and categories",
      "One-tap report sending to Google Sheets, with an offline queue",
      "Excel (.xlsx) export of reports",
      "Shift notifications for today and tomorrow",
      "Team petty-cash tracking",
      "No login or registration needed",
    ],
    screenshots: [
      { src: "/projects/jadwal-piket-cover.webp", alt: "Jadwal Piket screens: home, shift calendar and daily activity log", width: 1600, height: 900 },
      { src: "/projects/jadwal-piket-launch.webp", alt: "Home screen with tonight's shift, countdown and the next seven days", width: 600, height: 1218 },
      { src: "/projects/jadwal-piket-kalender.webp", alt: "Monthly shift calendar with shift legend", width: 600, height: 1218 },
      { src: "/projects/jadwal-piket-aktivitas.webp", alt: "Daily work activity log with report sending", width: 600, height: 1218 },
    ],
    statusNote:
      "In development and used on a physical Android phone. Screens with colleagues' names and spreadsheet identifiers are left out on purpose. Source code is private.",
  },
];

/** Other public repositories, verified from their READMEs. */
export const moreProjects: MinorProject[] = [
  {
    name: "SPARK",
    description:
      "Web dating app deployed on Railway with a Supabase backend. Ran full QA — auth guards, chat XSS sanitisation, signed photo URLs, EXIF stripping — and designed a moderation panel.",
    stack: ["Next.js", "TypeScript", "Supabase", "Railway"],
    repoUrl: "https://github.com/ChaiDevelopment/spark",
  },
  {
    name: "Chai ❤ Nurma",
    description: "Couple app with shared finances and chat: a Kotlin/Jetpack Compose client with a NestJS + Prisma backend on Railway.",
    stack: ["Kotlin", "Jetpack Compose", "NestJS", "Prisma", "PostgreSQL", "Railway"],
    repoUrl: "https://github.com/ChaiDevelopment/chai-nurma-app",
  },
  {
    name: "HerCare",
    description:
      "Women's health tracking SaaS, in development: a 16-table schema, JWT with refresh tokens and Google OAuth.",
    stack: ["NestJS", "React", "Vite", "Prisma", "PostgreSQL", "OpenAI API"],
  },
  {
    name: "AquaLPG",
    description:
      "Water and gas delivery system in two versions: admin, courier and customer dashboards, POS, inventory and Leaflet maps, on a framework-free PHP MVC.",
    stack: ["PHP MVC", "MySQL/MariaDB", "Leaflet"],
  },
  {
    name: "AI Skin Scanner",
    description:
      "Native Android app that checks face framing on-device with ML Kit, then gets a structured visual skin observation from Google Gemini through a TypeScript backend. Explicitly not a medical diagnosis.",
    stack: ["Kotlin", "Jetpack Compose", "CameraX", "ML Kit", "Express", "Gemini", "Firebase"],
    repoUrl: "https://github.com/ChaiDevelopment/skin-scanner",
  },
  {
    name: "Atlas Sejarah Dunia",
    description:
      "World-history atlas with a draggable timeline from 3500 BCE to today: territories per period, trade routes, events and figures, with a focus on the Nusantara.",
    stack: ["React", "Vite", "TypeScript"],
    repoUrl: "https://github.com/ChaiDevelopment/world_story",
    liveUrl: "https://worldstory.vercel.app",
  },
  {
    name: "Chess Review",
    description:
      "Local-first chess game analysis: paste a PGN and get move-by-move evaluations, classifications and accuracy, powered by the open-source Stockfish engine.",
    stack: ["Python", "Node.js", "Stockfish"],
    repoUrl: "https://github.com/ChaiDevelopment/analyst_chess_bychai",
    liveUrl: "https://analyst-chess-bychai.vercel.app",
  },
  {
    name: "MAM!",
    description:
      "Location-based food discovery and review community for Indonesia, with an OpenStreetMap map and tens of thousands of imported places.",
    stack: ["TypeScript", "OpenStreetMap"],
    repoUrl: "https://github.com/ChaiDevelopment/mam",
  },
  {
    name: "MC Booking Platform",
    description:
      "Booking platform for an events MC that replaces WhatsApp and Google Form ordering: customer website, admin CMS and an API, with an Android app planned.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Kotlin"],
    repoUrl: "https://github.com/ChaiDevelopment/hari-mc",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
