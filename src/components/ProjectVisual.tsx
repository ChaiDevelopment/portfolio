import Image from "next/image";
import type { Project } from "@/data/types";

/**
 * Shows the first screenshot, or a typographic placeholder when a project has
 * no screenshot yet — never a fake mock-up.
 */
export function ProjectVisual({ project, priority = false, sizes }: { project: Project; priority?: boolean; sizes: string }) {
  const shot = project.screenshots[0];
  if (shot) {
    return (
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className="size-full object-cover object-top"
      />
    );
  }
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-surface-2">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]"
      />
      <div className="relative text-center">
        <p
          aria-hidden="true"
          className="mx-auto flex size-14 items-center justify-center rounded-xl border border-line-strong bg-surface font-mono text-xl font-semibold text-accent"
        >
          {project.name.charAt(0)}
        </p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Screenshots coming soon</p>
      </div>
    </div>
  );
}
