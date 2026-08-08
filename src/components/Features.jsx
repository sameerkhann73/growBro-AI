import Reveal from "./Reveal";

const features = [
  {
    title: "Unified Inbox",
    desc: "Every WhatsApp, Instagram, and email chat in one place.",
    accent: "marigold",
    icon: (
      <path
        d="M4 6h16v11a1 1 0 01-1 1H8l-4 3V6z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: "Smart Lead Scoring",
    desc: "Automatically flags your hottest leads.",
    accent: "leaf",
    icon: (
      <path
        d="M4 17l4-5 3 3 6-8 3 3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: "One-Click Follow-Ups",
    desc: "Pre-built templates so no lead goes cold.",
    accent: "marigold",
    icon: (
      <path
        d="M13 3L5 13h5l-1 8 8-10h-5l1-8z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: "Real-Time Analytics",
    desc: "See what's converting and what isn't.",
    accent: "leaf",
    icon: (
      <path
        d="M4 20V10M11 20V4M18 20v-7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
    ),
  },
];

export default function Features() {
  return (
    <section id="product" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            What NimbusCRM does
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-700 leading-tight text-ink sm:text-4xl">
            Everything a chat-first sales process actually needs
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 90}
              className="group rounded-2xl border border-ink/8 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-xl hover:shadow-ink/5"
            >
              <div
                className={`grid h-11 w-11 place-items-center rounded-xl ${
                  f.accent === "marigold" ? "bg-marigold/15 text-marigold-dark" : "bg-leaf/15 text-leaf-dark"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
                  {f.icon}
                </svg>
              </div>
              <h3 className="mt-5 font-display text-xl font-700 text-ink">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
