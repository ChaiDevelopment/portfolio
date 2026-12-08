import type { Profile, SocialLink } from "./types";

/**
 * DRAFT MODE
 * true  → content marked "to-confirm" is shown with a visible "To confirm" marker,
 *         so you can review everything in the browser.
 * false → unconfirmed content is hidden or shown neutrally. Set to false before publishing.
 * (Since the CV update, all experience and project content is "verified".)
 */
export const DRAFT_MODE = false;

/** Source of truth for personal facts: the CV in /public/cv (December 2026). */
export const profile: Profile = {
  name: "Mohamad Chairul Umayyah Rosadi",
  shortName: "Chai",
  initials: "CR",
  roles: ["IT Infrastructure", "Application Support", "IT Operations"],
  headline: "Building Reliable Systems. Engineering Better Experiences.",
  intro:
    "I'm an IT professional with about six years across infrastructure, network operations, system monitoring and application support — and I build full-stack and AI-powered software on the side.",
  location: "Bogor, Jawa Barat, Indonesia",
  availability: "Open to IT infrastructure, application support and IT operations roles from January 2027",
  cvUrl: "/cv/Mohamad-Chairul-Umayyah-Rosadi-CV.pdf",
  email: "chairulummayah@gmail.com",
  whatsapp: "6282240819775",
  whatsappDisplay: "+62 822-4081-9775",
};

export const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "ChaiDevelopment",
    href: "https://github.com/ChaiDevelopment",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "mohammad-chairul",
    href: "https://www.linkedin.com/in/mohammad-chairul-57a542159/",
  },
  {
    id: "email",
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: profile.whatsappDisplay,
    href: `https://wa.me/${profile.whatsapp}`,
  },
];

export const aboutParagraphs: string[] = [
  "I have spent about six years in IT infrastructure, technical support, network operations, system monitoring and application support. Since 2023 I have supported government electronic services in the Lembaga National Single Window (LNSW) ecosystem under Indonesia's Ministry of Finance, working on-site NOC shifts and helping users from government institutions and private organisations.",
  "Before that I ran networks and infrastructure in hospitality and food & beverage: MikroTik hotspots and bandwidth management for a hotel, and VMware, VPNs and POS systems across the outlets of a multi-brand restaurant group.",
  "Alongside that, I build and deploy my own software with Node.js, NestJS, React and Kotlin, plus AI API integrations — using Claude Code for AI-assisted development. Working on both sides shapes how I build: I think about monitoring, failure modes and the person on the support line, not only the feature.",
];

export const aboutHighlights: { title: string; body: string }[] = [
  { title: "Infrastructure & networking", body: "MikroTik, VPN, IP Hotspot, bandwidth management, VMware and Linux." },
  { title: "Operations & monitoring", body: "NOC shifts with Grafana, Zabbix, RabbitMQ and API monitoring in Postman." },
  { title: "Application support", body: "First-line troubleshooting and incident handling for government e-services." },
  { title: "Databases", body: "SQL and PostgreSQL in operations; MySQL/MariaDB and Prisma in my own projects." },
  { title: "Software development", body: "Web and Android apps with NestJS, React and Kotlin, from schema to deployment." },
  { title: "AI integration", body: "Claude, OpenAI and Groq APIs, with Claude Code for AI-assisted development." },
];
