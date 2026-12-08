import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import { profile, socials } from "@/data/profile";
import { SITE_URL, absoluteUrl } from "@/lib/site";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const title = `${profile.name} — IT Infrastructure, Application Support & IT Operations`;
const description =
  "Portfolio of Mohamad Chairul Umayyah Rosadi, an IT professional in Bogor, Indonesia with about six years in IT infrastructure, network operations, system monitoring and application support — and a builder of web, Android and AI-powered apps.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s — ${profile.name}` },
  description,
  applicationName: `${profile.shortName} — Portfolio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "Mohamad Chairul Umayyah Rosadi",
    "IT Infrastructure Indonesia",
    "Application Support Engineer",
    "IT Operations Engineer",
    "NOC Engineer Indonesia",
    "IT Support Engineer Indonesia",
    "MikroTik Engineer Bogor",
    "Full Stack Developer Indonesia",
    "Software Developer Bogor",
    "IT Engineer Jakarta",
    "Kotlin Android Developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.name} — Portfolio`,
    title,
    description,
    locale: "en_US",
    firstName: "Mohamad Chairul",
    lastName: "Umayyah Rosadi",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: `${profile.name} — ${profile.roles.join(" · ")}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/og-default.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0c0e" },
    { media: "(prefers-color-scheme: light)", color: "#f5f5f2" },
  ],
};

// Before first paint: apply the saved/system theme, and enable scroll reveals
// (with a fallback that shows everything if the app fails to start within 3s).
const themeScript = `(function(){var h=document.documentElement;h.classList.add('js');setTimeout(function(){if(!window.__revealReady)h.classList.remove('js')},3000);try{var t=localStorage.getItem('theme');var d=t?t==='dark':!matchMedia('(prefers-color-scheme: light)').matches;var e=document.documentElement;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light'}catch(_){document.documentElement.classList.add('dark')}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.shortName,
  url: SITE_URL,
  image: absoluteUrl("/og/og-default.png"),
  jobTitle: profile.roles,
  address: { "@type": "PostalAddress", addressLocality: "Bogor", addressRegion: "Jawa Barat", addressCountry: "ID" },
  worksFor: { "@type": "Organization", name: "PT Electronic Data Interchange Indonesia" },
  alumniOf: { "@type": "EducationalOrganization", name: "SMK Negeri 3 Kota Bogor" },
  knowsLanguage: "id",
  knowsAbout: ["IT Infrastructure", "Application Support", "IT Operations", "NOC Operations", "MikroTik", "VMware", "Linux", "PostgreSQL", "RabbitMQ", "Grafana", "Zabbix", "NestJS", "React", "Kotlin", "AI Integration"],
  sameAs: socials.filter((s) => s.id === "github" || s.id === "linkedin").map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="min-h-dvh font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
