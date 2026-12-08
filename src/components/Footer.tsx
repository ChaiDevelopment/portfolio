import Link from "next/link";
import { profile, socials } from "@/data/profile";
import { navItems } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-medium">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.roles.join(" · ")}</p>
          <p className="mt-6 text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js and Tailwind CSS.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
          {navItems.map((n) => (
            <Link key={n.id} href={n.href} className="text-muted hover:text-fg">
              {n.label}
            </Link>
          ))}
          {socials
            .filter((s) => s.id === "github" || s.id === "linkedin")
            .map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
                {s.label}
              </a>
            ))}
        </nav>
      </div>
    </footer>
  );
}
