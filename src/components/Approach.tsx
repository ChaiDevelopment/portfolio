import { principles } from "@/data/skills";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Approach() {
  return (
    <Section id="approach" index="05" eyebrow="Engineering approach" title="How I work, from ticket to deployment.">
      <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title} className={`bg-surface p-6 md:p-7 ${i === principles.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
            <Reveal delay={(i % 3) * 0.05}>
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          </li>
        ))}
        {/* Fill the empty grid cell on large screens so the border grid stays even. */}
        <li aria-hidden="true" className="hidden bg-surface lg:block lg:col-span-2" />
      </ol>
    </Section>
  );
}
