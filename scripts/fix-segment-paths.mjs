// Post-build fix for Next.js static export: segment-prefetch files are written as nested
// folders (e.g. __next.projects/$d$slug/__PAGE__.txt) while the client router requests
// dotted flat names (__next.projects.$d$slug.__PAGE__.txt). Without this, static hosts
// return 404 for prefetches and navigation falls back to full page loads.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = join(import.meta.dirname, "..", "out");
let created = 0;

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(p, dir);
    else walk(p);
  }
};

// Copy every file under a "__next.*" folder to "<parent>/<dotted path>".
const flatten = (segDir, parent) => {
  const visit = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) visit(p);
      else {
        const flat = join(parent, relative(parent, p).split(sep).join("."));
        if (!existsSync(flat)) {
          copyFileSync(p, flat);
          created++;
        }
      }
    }
  };
  visit(segDir);
};

walk(out);
console.log(`[fix-segment-paths] created ${created} flat segment aliases`);
