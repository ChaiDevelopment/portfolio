// Verifies every internal link and asset reference in the static export resolves to a file.
// Run after `npm run build`: npm run check:links
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const out = join(import.meta.dirname, "..", "out");
if (!existsSync(out)) {
  console.error("No ./out directory — run `npm run build` first.");
  process.exit(1);
}

const htmlFiles = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) htmlFiles.push(p);
  }
};
walk(out);

const resolves = (path) => {
  const clean = decodeURIComponent(path.split("#")[0].split("?")[0]);
  if (clean === "" || clean === "/") return existsSync(join(out, "index.html"));
  const target = join(out, clean);
  return existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
};

let checked = 0;
const broken = [];
const ids = new Map();
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  ids.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}
const home = join(out, "index.html");
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    checked++;
    if (!resolves(url)) broken.push(`${relative(out, file)} → ${url}`);
    const hash = url.split("#")[1];
    if (attr === "href" && hash && url.split("#")[0] === "/" && !ids.get(home)?.has(hash))
      broken.push(`${relative(out, file)} → ${url} (missing #${hash} on home page)`);
  }
}

console.log(`Checked ${checked} internal links/assets across ${htmlFiles.length} HTML files.`);
if (broken.length) {
  console.error(`Broken (${broken.length}):\n  ` + broken.join("\n  "));
  process.exit(1);
}
console.log("All internal links resolve.");
