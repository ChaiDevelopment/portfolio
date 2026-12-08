# Portfolio — Mohamad Chairul Umayyah Rosadi

Personal engineering portfolio. IT Support Engineer · Full-Stack Developer · AI & Automation Engineer.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Lucide.
No runtime server, database or analytics: the build output in `out/` is plain HTML/CSS/JS.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run verify       # typecheck + content tests + production build + internal link check
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Static export to `out/` (+ fixes Next's segment-prefetch file names) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (Next.js config) |
| `npm test` | Content integrity tests (`scripts/check-content.ts`) |
| `npm run check:links` | Every internal link/asset in `out/` resolves |
| `npm run deploy` | Build and deploy to Cloudflare Workers (static assets) |

## Editing content

All content lives in **`src/data/`**. Components never hard-code profile or project text.

| File | Contents |
|---|---|
| `profile.ts` | Name, headline, contact, socials, About text, **`DRAFT_MODE`**, CV link |
| `experience.ts` | Work history and responsibilities |
| `skills.ts` | Skill groups and the engineering-approach principles |
| `projects.ts` | Featured projects (case studies) and "More on GitHub" |
| `types.ts` | The content model, a ready schema for a future CMS |

### Verification and draft mode

Each experience item, responsibility and project has `verification: "verified" | "to-confirm"`.

- `DRAFT_MODE = true` (current): unconfirmed content is shown with a dashed **To confirm** marker.
- `DRAFT_MODE = false` (before publishing): unconfirmed responsibilities are hidden, and unconfirmed
  projects show the neutral status "Not publicly available".

After confirming something, change its `verification` to `"verified"`.

### Adding things

- **CV:** put the PDF in `public/cv/` and set `profile.cvUrl` (for example `"/cv/Mohamad-Chairul-Umayyah-Rosadi-CV.pdf"`).
  While it is `null`, the button reads "Request CV" and opens an email.
- **Screenshots:** add WebP files to `public/projects/` and list them in the project's `screenshots`.
  The first one is the cover; the rest appear in a gallery on the case-study page.
- **New project:** add an object to `projects` in `projects.ts`. Its page `/projects/<slug>/`, the sitemap and
  metadata are generated automatically. `npm test` checks the required fields.

## SEO

- Per-page title, description, canonical URL, Open Graph and Twitter cards
- JSON-LD: `Person` (site-wide), `CreativeWork` + `BreadcrumbList` (case studies)
- `sitemap.xml` and `robots.txt` generated at build time
- Open Graph image: `public/og/og-default.png` (1200×630)

**Set `NEXT_PUBLIC_SITE_URL`** to your final domain at build time. Without it, canonical URLs and the sitemap
use the placeholder `https://your-domain.example` (the build prints a warning).

## Deploy to Cloudflare

**Option A: Cloudflare Pages (Git integration)**

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Environment variable | `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com` |
| Node version | 22 or newer (`NODE_VERSION=22`) |

`public/_headers` adds security headers and long-term caching for hashed assets.

**Option B: Cloudflare Workers (static assets) from your machine**

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
npx wrangler deploy          # uses wrangler.jsonc → serves ./out, 404.html for unknown paths
```

## Structure

```
src/
  app/
    layout.tsx               fonts, metadata, theme script, Person JSON-LD, header/footer
    page.tsx                 home: composes the sections
    projects/[slug]/page.tsx case-study pages (statically generated)
    sitemap.ts, robots.ts, not-found.tsx, globals.css (design tokens)
  components/                one file per section + shared UI
  data/                      all content (see above)
  lib/site.ts                site URL, draft-mode helpers, nav, link builders
scripts/                     content tests, link checker, post-build fix
public/                      screenshots, OG image, icon, _headers
```

## Design notes

- Dark and light themes from CSS variables. Defaults to the system preference; the choice is saved in `localStorage`.
- The hero background is a small canvas network topology. It pauses off-screen and in hidden tabs, and draws one
  static frame for `prefers-reduced-motion`.
- Scroll reveals use CSS + IntersectionObserver. Content is visible by default and is only hidden once JavaScript
  is confirmed running, with a 3-second fallback, so the page never stays blank.
- The contact form has no backend: it opens the visitor's WhatsApp or email app with the message pre-filled, and
  says so. Nothing pretends to be "sent".
