import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#product", label: "Product" },
    { href: "#pricing", label: "Pricing" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 bg-ink transition-colors duration-300 ${
        scrolled ? "bg-ink/95 backdrop-blur border-b border-ink-3" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10"
      >
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-700 text-paper">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-lg bg-marigold text-ink font-display font-800"
          >
            N
          </span>
          NimbusCRM
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-paper/80 transition-colors hover:text-marigold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#trial"
            className="rounded-full bg-marigold px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:bg-marigold-dark"
          >
            Start Free Trial
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md text-paper md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-ink-3 bg-ink px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-paper/90 hover:text-marigold"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#trial"
                onClick={() => setOpen(false)}
                className="mt-2 inline-block rounded-full bg-marigold px-5 py-2.5 text-sm font-semibold text-ink"
              >
                Start Free Trial
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
