import { aboutHighlights, aboutParagraphs } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="Operations experience, engineering mindset.">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
          {aboutParagraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-fg" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {aboutHighlights.map((h) => (
              <li key={h.title} className="bg-surface p-5">
                <h3 className="text-sm font-medium">{h.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{h.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
