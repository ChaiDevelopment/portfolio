import { DRAFT_MODE } from "@/data/profile";
import type { ProjectStatus, Verification } from "@/data/types";

const FALLBACK_URL = "https://your-domain.example";

/** Public origin of the site, set with NEXT_PUBLIC_SITE_URL at build time. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_URL).replace(/\/+$/, "");

if (typeof window === "undefined" && SITE_URL === FALLBACK_URL && process.env.NODE_ENV === "production") {
  console.warn("[portfolio] NEXT_PUBLIC_SITE_URL is not set — canonical URLs and the sitemap use a placeholder domain.");
}

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Whether a piece of content may be shown in the current mode. */
export const isPublishable = (v: Verification) => v === "verified" || DRAFT_MODE;

/** Whether to show a visible "To confirm" marker. */
export const showConfirmMarker = (v: Verification) => DRAFT_MODE && v === "to-confirm";

export const statusLabel = (status: ProjectStatus): string => {
  switch (status) {
    case "live":
      return "Live";
    case "in-development":
      return "In development";
    case "concept":
      return "Concept";
    case "unconfirmed":
      return DRAFT_MODE ? "Status to confirm" : "Not publicly available";
  }
};

export const navItems = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#skills", id: "skills", label: "Skills" },
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#approach", id: "approach", label: "Approach" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;

export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mailtoLink = (email: string, subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const qs = params.toString().replace(/\+/g, "%20");
  return `mailto:${email}${qs ? `?${qs}` : ""}`;
};
