import type { ProjectStatus } from "@/data/types";
import { statusLabel } from "@/lib/site";

const styles: Record<ProjectStatus, string> = {
  live: "text-accent border-accent/30 bg-accent-soft",
  "in-development": "text-fg border-line-strong bg-surface-2",
  concept: "text-muted border-line bg-surface-2",
  unconfirmed: "text-muted border-line border-dashed",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${styles[status]}`}>
      {status === "live" && <span className="pulse-dot relative size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {statusLabel(status)}
    </span>
  );
}

/** Small marker for content that still needs the owner's confirmation (draft mode only). */
export function ConfirmMarker({ label = "To confirm" }: { label?: string }) {
  return (
    <span
      title="Draft content: confirm before publishing (DRAFT_MODE in src/data/profile.ts)"
      className="inline-flex shrink-0 items-center rounded border border-dashed border-warn/50 bg-warn-soft px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-warn"
    >
      {label}
    </span>
  );
}
