/**
 * Content model for the whole site. Every page reads from src/data/*,
 * so content can later move to a CMS or JSON API without touching components.
 */

/** How sure we are that a piece of content is accurate and publishable. */
export type Verification =
  | "verified" // checked against a public repo, live site or the owner
  | "to-confirm"; // supplied as a draft; the owner must confirm before publishing

export type ProjectStatus =
  | "live" // deployed and publicly reachable
  | "in-development" // code exists, actively being built
  | "concept" // idea / design stage
  | "unconfirmed"; // no public evidence found yet

export interface Link {
  label: string;
  href: string;
}

export interface SocialLink extends Link {
  id: "github" | "linkedin" | "email" | "whatsapp" | "website";
  /** Human-readable handle shown next to the icon. */
  handle: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  roles: string[];
  headline: string;
  intro: string;
  location: string;
  availability: string;
  /** Path to a PDF in /public, or null while no CV is uploaded. */
  cvUrl: string | null;
  email: string;
  /** International format without "+", e.g. 6282240819775. */
  whatsapp: string;
  whatsappDisplay: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  /** Client or site the work was done for, e.g. "Lembaga National Single Window (LNSW)". */
  assignment?: string;
  location?: string;
  summary: string;
  /** Tools and systems used in the role. */
  environment: string[];
  verification: Verification;
  responsibilities: { text: string; verification: Verification }[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface ArchitectureLayer {
  name: string;
  detail: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  verification: Verification;
  /** Short paragraph used on cards and as the meta description. */
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: ArchitectureLayer[];
  stack: string[];
  /** Implemented features (verified) or intended scope (to-confirm). */
  features: string[];
  screenshots: Screenshot[];
  liveUrl?: string;
  repoUrl?: string;
  /** Free-form note shown on the case-study page about what is and isn't done. */
  statusNote: string;
}

export interface MinorProject {
  name: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface Education {
  school: string;
  program: string;
  period: string;
}

export interface Principle {
  title: string;
  body: string;
}
