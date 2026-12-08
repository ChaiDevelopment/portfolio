import { Activity, Bot, Database, Layers, MonitorSmartphone, Network } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons = [Network, Activity, Database, MonitorSmartphone, Bot, Layers];

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Skills"
      title="A toolkit that spans operations and code."
      intro="The same groups as in my CV. No percentage bars — the experience above and the projects below show the work."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={group.title} delay={i * 0.05} className="h-full">
              <div className="h-full rounded-xl border border-line bg-surface p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-md bg-accent-soft text-accent">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold tracking-tight">{group.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((s) => (
                    <li key={s} className="rounded-md border border-line bg-bg px-2.5 py-1 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
