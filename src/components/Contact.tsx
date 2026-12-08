import { ArrowUpRight, Mail } from "lucide-react";
import { profile, socials } from "@/data/profile";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons";
import { ContactComposer } from "./ContactComposer";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  whatsapp: WhatsappIcon,
  email: ({ className }: { className?: string }) => <Mail className={className} aria-hidden="true" />,
  website: ({ className }: { className?: string }) => <ArrowUpRight className={className} aria-hidden="true" />,
};

export function Contact() {
  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Let's build something reliable."
      intro={`${profile.availability}, and to freelance web and app projects.`}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {socials.map((s) => {
              const Icon = icons[s.id];
              const external = s.href.startsWith("http");
              return (
                <li key={s.id}>
                  <a
                    href={s.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-2"
                  >
                    <span className="flex size-10 items-center justify-center rounded-md border border-line text-muted transition-colors group-hover:border-accent group-hover:text-accent">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{s.label}</span>
                      <span className="block truncate text-sm text-muted">{s.handle}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-muted">Based in {profile.location} · UTC+7</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactComposer email={profile.email} whatsapp={profile.whatsapp} />
        </Reveal>
      </div>
    </Section>
  );
}
