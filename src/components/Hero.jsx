const messages = [
  { from: "them", text: "Hi, do you still have the oak dining table in stock?", delay: 300 },
  { from: "you", text: "Yes! Available in walnut & oak. Want me to send photos?", delay: 900 },
  { from: "them", text: "Yes please, and delivery to Andheri?", delay: 1500 },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-leaf/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-marigold/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-2">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
            CRM for chat-first businesses
          </p>

          <h1 className="font-display text-[2.6rem] font-800 leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-6xl">
            Turn WhatsApp chats into{" "}
            <span className="relative inline-block text-marigold">
              paying customers
              <svg
                aria-hidden="true"
                viewBox="0 0 300 18"
                className="absolute -bottom-2 left-0 w-full text-marigold/70"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 13c48-10 96-10 148-6 54 4 100 4 148-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/75">
            NimbusCRM tracks every lead across WhatsApp, Instagram, and email in one
            inbox, so nothing falls through the cracks.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              id="trial"
              href="#pricing"
              className="rounded-full bg-marigold px-7 py-3.5 text-center font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:bg-marigold-dark"
            >
              Start Free Trial
            </a>
            <a
              href="#contact"
              className="rounded-full border border-paper/25 px-7 py-3.5 text-center font-semibold text-paper transition-colors hover:border-paper/60"
            >
              Book a Demo
            </a>
          </div>

          <p className="mt-6 font-mono text-xs text-muted-2">
            No credit card needed &middot; Cancel anytime
          </p>
        </div>

        {/* Signature element: a chat thread resolving into a captured lead card */}
        <div className="relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
          <div className="rounded-[28px] border border-paper/10 bg-ink-2 p-5 shadow-2xl shadow-black/40">
            <div className="mb-4 flex items-center gap-2 border-b border-paper/10 pb-4">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-leaf/20 font-display text-sm font-700 text-leaf">
                CF
              </div>
              <div>
                <p className="text-sm font-semibold text-paper">Craftline Furniture</p>
                <p className="font-mono text-[11px] text-muted-2">WhatsApp &middot; 3 new</p>
              </div>
            </div>

            <ul className="flex flex-col gap-2.5">
              {messages.map((m, i) => (
                <li
                  key={i}
                  className={`bubble-in max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-snug ${
                    m.from === "you"
                      ? "self-end rounded-br-sm bg-marigold text-ink"
                      : "self-start rounded-bl-sm bg-ink-3 text-paper/90"
                  } ${m.from === "you" ? "ml-auto" : ""}`}
                  style={{ animationDelay: `${m.delay}ms` }}
                >
                  {m.text}
                </li>
              ))}
            </ul>

            <div
              className="bubble-in mt-4 flex items-center justify-between rounded-2xl border border-leaf/30 bg-leaf/10 px-4 py-3"
              style={{ animationDelay: "2200ms" }}
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-leaf">
                  Lead captured
                </p>
                <p className="text-sm font-semibold text-paper">Priya Menon &middot; Andheri</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-ink">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8.5l3 3 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>

          <div
            className="bubble-in absolute -bottom-5 -left-6 hidden rounded-xl border border-paper/10 bg-ink-2 px-3.5 py-2 font-mono text-[11px] text-paper/80 shadow-lg sm:block"
            style={{ animationDelay: "2600ms" }}
          >
            Lead score <span className="text-marigold">92 / 100</span>
          </div>
        </div>
      </div>
    </section>
  );
}
