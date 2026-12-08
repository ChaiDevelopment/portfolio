import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { moreProjects, projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { GithubIcon } from "./BrandIcons";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { StatusBadge } from "./StatusBadge";

function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const href = `/projects/${project.slug}/`;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-line-strong">
      <div className="aspect-[16/10] overflow-hidden border-b border-line">
        <div className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
          <ProjectVisual project={project} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {/* Category above the badge on every card, so badges line up across a row. */}
        <div className="flex flex-col items-start gap-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{project.category}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3 className={`mt-4 font-semibold tracking-tight ${large ? "text-[1.4rem]" : "text-xl"}`}>
          {/* Whole card is clickable through this stretched link. */}
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-fg/80">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        {project.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology">
            {project.stack.slice(0, large ? 6 : 4).map((s) => (
              <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                {s}
              </li>
            ))}
          </ul>
        )}
        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm">
          <Link href={href} className="inline-flex items-center gap-1 font-medium text-fg hover:text-accent">
            Case study <ArrowUpRight className="size-4" />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
              <ExternalLink className="size-3.5" /> Live
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
              <GithubIcon className="size-3.5" /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  // Live projects lead in a larger top row; the rest follow in a denser grid.
  const top = projects.slice(0, 3);
  const rest = projects.slice(3);
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Featured projects"
      title="Products I have designed and built."
      intro="Each project is labelled with its real status. Live projects link to the running site, and public ones to their source code."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {top.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05} className="h-full">
            <ProjectCard project={p} large />
          </Reveal>
        ))}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">More projects</h3>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {moreProjects.map((p) => (
            <li key={p.name} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-8">
              <p className="font-medium">{p.name}</p>
              <div>
                <p className="text-sm text-muted">{p.description}</p>
                <p className="mt-2 font-mono text-[11px] text-muted">{p.stack.join(" · ")}</p>
              </div>
              <div className="flex gap-4 text-sm">
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg" aria-label={`${p.name} live site`}>
                    <ExternalLink className="size-3.5" /> Live
                  </a>
                )}
                {p.repoUrl && (
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg" aria-label={`${p.name} source code`}>
                    <GithubIcon className="size-3.5" /> Code
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
