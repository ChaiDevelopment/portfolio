import type { Principle, SkillGroup } from "./types";

/** Skill groups, matching the "Technical Skills" table in the CV. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Infrastructure & networking",
    description: "Networks, virtualisation and servers.",
    skills: ["MikroTik", "VPN", "IP Hotspot", "Bandwidth management", "VMware", "Linux administration", "Network troubleshooting"],
  },
  {
    title: "Operations & monitoring",
    description: "Keeping services available and users productive.",
    skills: ["NOC operations", "Grafana", "Zabbix", "RabbitMQ", "Postman", "API monitoring", "Incident troubleshooting"],
  },
  {
    title: "Database & backend",
    description: "Data and the services around it.",
    skills: ["SQL", "PostgreSQL", "MySQL/MariaDB", "Node.js", "NestJS", "Fastify", "TypeScript", "Prisma", "PHP MVC", "REST API"],
  },
  {
    title: "Frontend & mobile",
    description: "Web and Android interfaces.",
    skills: ["React", "Vite", "Tailwind CSS", "Kotlin", "Jetpack Compose", "Capacitor", "Leaflet"],
  },
  {
    title: "AI",
    description: "Models and tools where they save real effort.",
    skills: ["Claude Code", "Claude API", "OpenAI API", "Groq API", "Python", "FastAPI", "PyTorch"],
  },
  {
    title: "Tools & deployment",
    description: "Shipping and running software.",
    skills: ["Git", "Railway", "Docker Compose", "Cloudflare Workers", "WordPress", "Esenesi Solusi Buana POS"],
  },
];

export const principles: Principle[] = [
  {
    title: "Understand the problem before coding",
    body: "Talk to the people affected, reproduce the issue, and write down what success looks like before choosing a tool.",
  },
  {
    title: "Design maintainable architecture",
    body: "Clear boundaries, typed data and small modules, so the next change — mine or someone else's — is cheap.",
  },
  {
    title: "Prioritize reliability and security",
    body: "Validate input, keep secrets out of code, plan for failure and make problems visible early.",
  },
  {
    title: "Build practical solutions",
    body: "Pick the simplest approach that solves the real need, ship it, and improve from actual usage.",
  },
  {
    title: "Automate repetitive workflows",
    body: "If a task is done by hand every day, it is a candidate for a script, a job or a small tool.",
  },
  {
    title: "Use AI responsibly",
    body: "Use models where they add value, ground them in reliable data, and be explicit about what they are not.",
  },
  {
    title: "Validate through testing",
    body: "Type checks, automated tests and a real run of the app before calling anything done.",
  },
];
