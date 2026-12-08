import Link from "next/link";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile, socials } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { mailtoLink } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { NetworkCanvas } from "./NetworkCanvas";
import { Intro } from "./Reveal";

export function Hero() {
  const github = socials.find((s) => s.id === "github")!;
  const linkedin = socials.find((s) => s.id === "linkedin")!;
  const current = experience[0];
  const firstYear = Math.min(...experience.map((e) => Number(e.period.match(/\d{4}/)?.[0] ?? 9999)));
  const liveCount = projects.filter((p) => p.status === "live").length;

  const cv = profile.cvUrl
    ? { href: profile.cvUrl, label: "Download CV", download: true }
    : {
        href: mailtoLink(profile.email, "CV request", `Hi ${profile.shortName},\n\nCould you share your latest CV?\n\n`),
        label: "Request CV",
        download: false,
      };

  return (
    <section aria-labelledby="hero-title" className="relative -mt-16 overflow-hidden pt-16">
      <NetworkCanvas className="absolute inset-0 -z-10 size-full [mask-image:radial-gradient(ellipse_75%_70%_at_70%_40%,black,transparent)]" />

      <div className="container-page grid min-h-[min(calc(100svh-4rem),54rem)] items-center gap-14 py-16 lg:grid-cols-[1.35fr_1fr] lg:py-24">
        <div>
          <Intro>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {profile.roles.map((r, i) => (
                <span key={r} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />}
                  {r}
                </span>
              ))}
            </p>
          </Intro>

          <Intro delay={0.05}>
            <h1 id="hero-title" className="mt-7 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.4rem]">
              Building Reliable Systems.{" "}
              <span className="text-muted">Engineering Better Experiences.</span>
            </h1>
          </Intro>

          <Intro delay={0.1}>
            <p className="mt-7 max-w-xl text-lg text-pretty text-muted">
              Hi, I&apos;m <strong className="font-medium text-fg">{profile.name}</strong>. {profile.intro}
            </p>
          </Intro>

          <Intro delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="group inline-flex h-11 items-center gap-2 rounded-md bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                View Projects
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={cv.href}
                {...(cv.download ? { download: "" } : {})}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong px-5 text-sm font-medium transition-colors hover:border-fg"
              >
                {cv.download ? <Download className="size-4" /> : <Mail className="size-4" />}
                {cv.label}
              </a>
              <Link
                href="/#contact"
                className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted transition-colors hover:text-fg"
              >
                Contact Me
              </Link>
            </div>
          </Intro>

          <Intro delay={0.2}>
            <div className="mt-10 flex items-center gap-5 text-muted">
              <a href={github.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-fg">
                <GithubIcon className="size-4" /> GitHub
              </a>
              <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-fg">
                <LinkedinIcon className="size-4" /> LinkedIn
              </a>
              <span className="inline-flex items-center gap-2 text-sm">
                <MapPin className="size-4" /> {profile.location}
              </span>
            </div>
          </Intro>
        </div>

        {/* Profile panel: only real, checkable facts. */}
        <Intro delay={0.25} className="lg:justify-self-end">
          <dl className="w-full max-w-sm rounded-xl border border-line bg-surface/80 font-mono text-xs backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <dt className="uppercase tracking-[0.16em] text-muted">Profile</dt>
              <dd className="inline-flex items-center gap-2 text-accent">
                <span className="pulse-dot relative size-1.5 rounded-full bg-current" aria-hidden="true" />
                Open to work
              </dd>
            </div>
            {[
              ["Experience", `Since ${firstYear} · about 6 years`],
              ["Current", `${current.company.match(/\((.*)\)/)?.[1] ?? current.company} · LNSW`],
              ["Focus", "Infrastructure · Operations · Software"],
              ["Based in", profile.location],
              ["Live projects", `${liveCount} deployed on Cloudflare`],
              ["Code", "github.com/ChaiDevelopment"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-line px-5 py-3.5 last:border-0">
                <dt className="uppercase tracking-[0.12em] text-muted">{k}</dt>
                <dd className="font-sans text-sm text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </Intro>
      </div>
    </section>
  );
}
