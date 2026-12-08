import type { Education, ExperienceItem } from "./types";

/** Work history, newest first. Source: CV (December 2026). */
export const experience: ExperienceItem[] = [
  {
    company: "PT Electronic Data Interchange Indonesia (EDI Indonesia)",
    role: "Customer Support Eksternal",
    period: "Jan 2023 – Dec 2026",
    assignment: "Lembaga National Single Window (LNSW), Ministry of Finance of Indonesia",
    summary:
      "Technical support and on-site NOC operations for government electronic services in the LNSW ecosystem, serving external users from government institutions and private organisations.",
    environment: ["SQL", "PostgreSQL", "Linux", "XML", "Postman", "RabbitMQ", "Zabbix", "Grafana", "NOC operations"],
    verification: "verified",
    responsibilities: [
      { text: "Provided technical support to external users from government institutions and private organisations", verification: "verified" },
      { text: "Performed initial troubleshooting and handled technical issues related to electronic services", verification: "verified" },
      { text: "Conducted on-site Network Operations Center (NOC) duties on morning, afternoon and night shift rotations", verification: "verified" },
      { text: "Monitored application services, APIs and system processes using Postman, RabbitMQ, Grafana and Zabbix", verification: "verified" },
      { text: "Supported system administration involving SQL, PostgreSQL, Linux and XML-based data", verification: "verified" },
      { text: "Monitored schedulers and handled operational issues, including AKL Reject", verification: "verified" },
      { text: "Supported Layer 1 Call Center operations and electronic services, including Data International and E-CoO/SKA", verification: "verified" },
      { text: "Coordinated issue handling with the relevant operational and technical teams", verification: "verified" },
    ],
  },
  {
    company: "PT Wiguna Berkat Melimpah",
    role: "IT Support",
    period: "Nov 2022 – Dec 2022",
    assignment: "Green Forest Hotel Bogor",
    location: "Bogor, Indonesia",
    summary: "Network and IT support for a hotel, focused on guest connectivity.",
    environment: ["MikroTik", "IP Hotspot", "Network management"],
    verification: "verified",
    responsibilities: [
      { text: "Managed MikroTik IP Hotspot systems for hotel guest connectivity", verification: "verified" },
      { text: "Created user accounts and configured bandwidth allocation", verification: "verified" },
      { text: "Provided technical support for hotel IT operations and troubleshot connectivity issues", verification: "verified" },
    ],
  },
  {
    company: "PT Reins Marindo Indonesia",
    role: "IT Infrastructure",
    period: "Jan 2020 – Dec 2021",
    assignment: "Business units: Gyu-Kaku, On-Yasai, Kappa Sushi",
    summary: "IT infrastructure and support across the outlets of a multi-brand restaurant group.",
    environment: ["MikroTik", "VMware", "VPN", "WordPress", "POS", "Esenesi Solusi Buana"],
    verification: "verified",
    responsibilities: [
      { text: "Provided technical support and IT infrastructure troubleshooting across restaurant outlets", verification: "verified" },
      { text: "Administered VMware virtualization", verification: "verified" },
      { text: "Managed MikroTik network infrastructure and VPN configurations", verification: "verified" },
      { text: "Supported WordPress and Point of Sale (POS) systems, including POS operations on Esenesi Solusi Buana", verification: "verified" },
      { text: "Collaborated with cross-functional teams to improve technical service delivery", verification: "verified" },
    ],
  },
];

export const education: Education[] = [
  {
    school: "SMK Negeri 3 Kota Bogor",
    program: "Computer and Network Engineering (Teknik Komputer dan Jaringan)",
    period: "2019 – 2020",
  },
];

export const languages = ["Bahasa Indonesia (native)"];
