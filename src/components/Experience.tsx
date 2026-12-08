import { Building2, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/experience";
import { isPublishable, showConfirmMarker } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { ConfirmMarker } from "./StatusBadge";

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Six years in IT infrastructure and operations."
      intro="From restaurant and hotel networks to government electronic services — keeping systems running and users productive."
    >
      <ol className="relative space-y-14 border-l border-line pl-8 md:pl-12">
        {experience.map((job, index) => {
          const items = job.responsibilities.filter((r) => isPublishable(r.verification));
          return (
            <li key={job.company} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-1 -left-[calc(2rem+0.5px)] flex size-4 -translate-x-1/2 items-center justify-center rounded-full border bg-bg md:-left-[calc(3rem+0.5px)] ${
                  index === 0 ? "border-accent" : "border-line-strong"
                }`}
              >
                <span className={`size-1.5 rounded-full ${index === 0 ? "bg-accent" : "bg-line-strong"}`} />
              </span>
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="flex items-start gap-2.5 text-xl font-semibold tracking-tight">
                      <Building2 className="mt-1 size-5 shrink-0 text-muted" aria-hidden="true" />
                      {job.company}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 font-medium text-fg/85">
                      {job.role}
                      {showConfirmMarker(job.verification) && <ConfirmMarker />}
                    </p>
                    {job.assignment && <p className="mt-1 text-sm text-muted">{job.assignment}</p>}
                  </div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">
                    {job.period}
                    {job.location && ` · ${job.location}`}
                  </p>
                </div>
                {isPublishable(job.verification) && <p className="mt-5 max-w-3xl text-pretty text-muted">{job.summary}</p>}
                {items.length > 0 && (
                  <ul className="mt-6 grid gap-x-8 gap-y-3 md:grid-cols-2">
                    {items.map((r) => (
                      <li key={r.text} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="flex-1">{r.text}</span>
                        {showConfirmMarker(r.verification) && <ConfirmMarker />}
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`Tools used at ${job.company}`}>
                  {job.environment.map((tool) => (
                    <li key={tool} className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
                      {tool}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Education</h3>
        <ul className="mt-5 space-y-3">
          {education.map((e) => (
            <li key={e.school} className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1 rounded-xl border border-line bg-surface px-5 py-4">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 size-5 shrink-0 text-muted" aria-hidden="true" />
                <div>
                  <p className="font-medium">{e.school}</p>
                  <p className="text-sm text-muted">{e.program}</p>
                </div>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">{e.period}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
