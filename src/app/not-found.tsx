import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page could not be found.</h1>
      <p className="mt-3 text-muted">The link may be outdated, or the page has moved.</p>
      <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-md bg-fg px-5 text-sm font-medium text-bg hover:opacity-90">
        Back to home
      </Link>
    </section>
  );
}
