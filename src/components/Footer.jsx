const navLinks = [
  { href: "#product", label: "Product" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  {
    label: "X (Twitter)",
    href: "https://x.com",
    path: "M4 4l16 16M20 4L4 20",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M4 9h3v11H4zM5.5 4a1.8 1.8 0 110 3.6 1.8 1.8 0 010-3.6zM10 9h3v1.6c.6-1 1.7-1.8 3.3-1.8 3 0 3.7 1.9 3.7 4.6V20h-3v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20h-3z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M7 4h10a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zm5 4.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm5.4-1.4a1 1 0 110 2 1 1 0 010-2z",
  },
];

export default function Footer() {
  return (
    <footer id="about" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#top" className="flex items-center gap-2 font-display text-lg font-700">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-lg bg-marigold text-ink font-display font-800"
              >
                N
              </span>
              NimbusCRM
            </a>
            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              The CRM built for small business owners who live on WhatsApp.
            </p>
          </div>

          <nav aria-label="Footer" id="contact">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted-2">
              Navigate
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-paper/75 hover:text-marigold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted-2">
              Follow
            </h2>
            <ul className="mt-4 flex items-center gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-marigold hover:text-marigold"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d={s.path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NimbusCRM. All rights reserved.</p>
          <p className="font-mono">Made for small businesses who reply fast.</p>
        </div>
      </div>
    </footer>
  );
}
