// Content integrity tests. Run with: npm test  (Node 22.18+ strips TypeScript types natively)
import { existsSync } from "node:fs";
import { join } from "node:path";
import { projects, moreProjects } from "../src/data/projects.ts";
import { profile, socials } from "../src/data/profile.ts";
import { experience } from "../src/data/experience.ts";
import { skillGroups, principles } from "../src/data/skills.ts";

let failures = 0;
let passes = 0;
const check = (ok: boolean, msg: string) => {
  if (ok) passes++;
  else {
    failures++;
    console.error(`  ✗ ${msg}`);
  }
};
const isHttps = (u?: string) => u === undefined || /^https:\/\/[^\s]+$/.test(u);
const publicDir = join(import.meta.dirname, "..", "public");

// Profile
check(profile.name.length > 0, "profile.name is set");
check(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(profile.email), `profile.email looks valid (${profile.email})`);
check(/^62\d{8,13}$/.test(profile.whatsapp), "profile.whatsapp is in international format without +");
check(profile.cvUrl === null || existsSync(join(publicDir, profile.cvUrl)), "profile.cvUrl points to a file in /public");
for (const s of socials) check(s.href.startsWith("mailto:") || isHttps(s.href), `social ${s.id} has a valid link`);

// Projects
const slugs = new Set<string>();
for (const p of projects) {
  check(/^[a-z0-9-]+$/.test(p.slug), `${p.name}: slug is URL-safe`);
  check(!slugs.has(p.slug), `${p.name}: slug is unique`);
  slugs.add(p.slug);
  for (const f of ["name", "tagline", "summary", "overview", "problem", "solution", "statusNote"] as const)
    check(p[f].trim().length > 0, `${p.name}: ${f} is not empty`);
  check(p.summary.length <= 260, `${p.name}: summary fits a meta description (${p.summary.length} chars)`);
  check(p.features.length > 0, `${p.name}: has features`);
  check(p.architecture.length > 0, `${p.name}: has architecture`);
  check(isHttps(p.liveUrl) && isHttps(p.repoUrl), `${p.name}: links use https`);
  // A project may only claim "live" if it actually links to a live site.
  check(p.status !== "live" || Boolean(p.liveUrl), `${p.name}: status "live" requires liveUrl`);
  // Unverified projects must not claim to be live.
  check(p.verification === "verified" || p.status !== "live", `${p.name}: unverified project is not marked live`);
  for (const s of p.screenshots) {
    check(existsSync(join(publicDir, s.src)), `${p.name}: screenshot ${s.src} exists`);
    check(s.alt.trim().length > 10, `${p.name}: screenshot has descriptive alt text`);
  }
}
for (const m of moreProjects) check(isHttps(m.repoUrl) && isHttps(m.liveUrl), `${m.name}: links use https`);

// Other content
check(experience.length > 0, "experience has at least one entry");
check(skillGroups.every((g) => g.skills.length > 0), "every skill group has skills");
check(principles.length >= 5, "engineering approach has principles");
check(existsSync(join(publicDir, "og", "og-default.png")), "default Open Graph image exists");

console.log(`\nContent checks: ${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
