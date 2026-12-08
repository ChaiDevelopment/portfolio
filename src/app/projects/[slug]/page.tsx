import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Info } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { ConfirmMarker, StatusBadge } from "@/components/StatusBadge";
import { profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";
import { absoluteUrl, showConfirmMarker } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name} — ${project.tagline}`;
  const image = project.screenshots[0]?.src ?? "/og/og-default.png";
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: { type: "article", url: `/projects/${project.slug}/`, title, description: project.summary, images: [image] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [image] },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[12rem_1fr] md:gap-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{title}</h2>
        <div className="text-pretty">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const draft = showConfirmMarker(project.verification);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: project.tagline,
    description: project.summary,
    url: absoluteUrl(`/projects/${project.slug}/`),
    author: { "@type": "Person", name: profile.name },
    keywords: project.stack.join(", "),
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/#projects") },
      { "@type": "ListItem", position: 3, name: project.name, item: absoluteUrl(`/projects/${project.slug}/`) },
    ],
  };

  return (
    <article className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]) }} />

      <header className="container-page pt-10 md:pt-16">
        <nav aria-label="Breadcrumb">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
            <ArrowLeft className="size-4" /> All projects
          </Link>
        </nav>
        <Reveal>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{project.category}</p>
            <StatusBadge status={project.status} />
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-xl text-pretty text-muted">{project.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-fg px-5 text-sm font-medium text-bg hover:opacity-90"
              >
                <ExternalLink className="size-4" /> Visit live site
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong px-5 text-sm font-medium hover:border-fg"
              >
                <GithubIcon className="size-4" /> Source code
              </a>
            )}
          </div>
        </Reveal>
      </header>

      {draft && (
        <div className="container-page mt-10">
          <p className="flex items-start gap-3 rounded-lg border border-dashed border-warn/50 bg-warn-soft px-4 py-3 text-sm text-warn">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Draft: no public repository or demo was found for this project. The scope below comes from the project brief
            and must be confirmed before publishing.
          </p>
        </div>
      )}

      <Reveal className="container-page mt-12">
        <div className="aspect-[16/9] overflow-hidden rounded-xl border border-line md:aspect-[16/8]">
          <ProjectVisual project={project} priority sizes="(min-width: 1152px) 1088px, 100vw" />
        </div>
      </Reveal>

      <div className="container-page mt-16">
        <Block title="Overview">
          <p className="text-lg leading-relaxed">{project.overview}</p>
        </Block>
        <Block title="Problem">
          <p className="leading-relaxed text-muted">{project.problem}</p>
        </Block>
        <Block title="Solution">
          <p className="leading-relaxed text-muted">{project.solution}</p>
        </Block>
        <Block title="Architecture">
          <dl className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {project.architecture.map((layer) => (
              <div key={layer.name} className="grid gap-1 px-5 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-sm font-medium">{layer.name}</dt>
                <dd className="text-sm text-muted">{layer.detail}</dd>
              </div>
            ))}
          </dl>
        </Block>
        <Block title="Technology">
          {project.stack.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs">
                  {s}
                </li>
              ))}
              {draft && <li><ConfirmMarker /></li>}
            </ul>
          ) : (
            <p className="text-muted">To be documented.</p>
          )}
        </Block>
        <Block title={project.verification === "verified" ? "Key features" : "Planned scope"}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm leading-relaxed">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </Block>
        {project.screenshots.length > 1 && (
          <Block title="Screenshots">
            {(() => {
              const gallery = project.screenshots.slice(1);
              // Phone screenshots (portrait) sit in a denser grid than desktop ones.
              const portrait = gallery.every((s) => s.height > s.width);
              return (
                <ul className={`grid gap-4 ${portrait ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-2"}`}>
                  {gallery.map((s) => (
                    <li key={s.src}>
                      <a href={s.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-line-strong">
                        <Image
                          src={s.src}
                          alt={s.alt}
                          width={s.width}
                          height={s.height}
                          className="h-auto w-full"
                          sizes={portrait ? "(min-width: 1024px) 170px, (min-width: 640px) 30vw, 45vw" : "(min-width: 768px) 440px, 100vw"}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              );
            })()}
          </Block>
        )}
        <Block title="Status">
          <div className="flex flex-col items-start gap-3">
            <StatusBadge status={project.status} />
            <p className="leading-relaxed text-muted">{project.statusNote}</p>
          </div>
        </Block>
      </div>

      <nav aria-label="More projects" className="container-page mt-10 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
        <Link href={`/projects/${prev.slug}/`} className="group rounded-xl border border-line p-5 hover:border-line-strong">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <ArrowLeft className="size-3.5" /> Previous
          </span>
          <span className="mt-2 block font-medium group-hover:text-accent">{prev.name}</span>
        </Link>
        <Link href={`/projects/${next.slug}/`} className="group rounded-xl border border-line p-5 text-right hover:border-line-strong">
          <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Next <ArrowRight className="size-3.5" />
          </span>
          <span className="mt-2 block font-medium group-hover:text-accent">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
