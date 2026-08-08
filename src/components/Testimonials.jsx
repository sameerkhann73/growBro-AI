import Reveal from "./Reveal";

const quotes = [
  {
    quote: "NimbusCRM cut our response time from hours to minutes.",
    name: "Rohit S.",
    role: "Founder, Craftline Furniture",
    initials: "RS",
  },
  {
    quote: "We finally stopped losing leads in random WhatsApp chats.",
    name: "Anita K.",
    role: "Anita's Bakehouse",
    initials: "AK",
  },
];

export default function Testimonials() {
  return (
    <section aria-label="Customer testimonials" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            From the inbox
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-700 leading-tight text-ink sm:text-4xl">
            Small businesses, fewer missed leads
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {quotes.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <figure className="relative rounded-2xl rounded-tl-sm border border-ink/8 bg-white/70 p-8 shadow-sm">
                <svg
                  aria-hidden="true"
                  width="34"
                  height="26"
                  viewBox="0 0 34 26"
                  className="mb-4 text-marigold/60"
                >
                  <path
                    d="M0 26V15.6C0 6.4 5.4 1 14 0l1.4 4.6C9.6 6 6.8 9 6.6 13.4H14V26H0ZM19.6 26V15.6C19.6 6.4 25 1 33.6 0L35 4.6c-5.8 1.4-8.6 4.4-8.8 8.8h7.4V26H19.6Z"
                    fill="currentColor"
                  />
                </svg>
                <blockquote className="font-display text-xl font-500 leading-snug text-ink sm:text-2xl">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-display text-sm font-700 text-paper">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{t.name}</span>
                    <span className="block font-mono text-xs text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
