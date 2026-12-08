import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line py-20 md:py-28 ${className}`}>
      <div className="container-page">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true"> / </span>
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-pretty text-muted md:text-lg">{intro}</p>}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
