/**
 * Marks content to fade up when it scrolls into view. Server-rendered and visible by
 * default: it is only hidden once the inline script in layout.tsx adds `.js` to <html>,
 * and RevealObserver reveals it. If scripts fail, the `.js` class is removed after 3s.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div data-reveal="" className={className} style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}

/** Above-the-fold entrance: pure CSS animation on load, no JavaScript needed. */
export function Intro({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`intro ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
