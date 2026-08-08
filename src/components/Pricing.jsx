import Reveal from "./Reveal";

const plans = [
  {
    name: "Starter",
    price: "1,999",
    highlight: false,
    lines: ["Up to 500 leads / mo", "1 user"],
  },
  {
    name: "Growth",
    price: "4,999",
    highlight: true,
    lines: ["Up to 5,000 leads / mo", "5 users", "WhatsApp automation"],
  },
  {
    name: "Pro",
    price: "9,999",
    highlight: false,
    lines: ["Unlimited leads", "Unlimited users", "Priority support"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-ink py-24 text-paper md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-2">Pricing</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-700 leading-tight sm:text-4xl">
            Plans that scale with your lead volume
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:items-start">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="h-full">
              <div
                className={`perforated-top flex h-full flex-col rounded-b-xl rounded-t-sm bg-paper px-7 pb-8 pt-9 text-ink shadow-2xl shadow-black/30 ${
                  p.highlight ? "md:-translate-y-4 ring-2 ring-marigold" : ""
                }`}
              >
                {p.highlight && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-marigold px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wide text-ink">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-700">{p.name}</h3>
                <p className="mt-3 font-mono text-4xl font-500 tracking-tight">
                  ₹{p.price}
                  <span className="text-base font-normal text-muted">/mo</span>
                </p>

                <div className="my-6 border-t border-dashed border-ink/20" />

                <ul className="flex flex-1 flex-col gap-3">
                  {p.lines.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-ink/80">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-leaf-dark"
                      >
                        <path
                          d="M3 8.5l3 3 7-7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {line}
                    </li>
                  ))}
                </ul>

                <a
                  href="#trial"
                  className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                    p.highlight
                      ? "bg-marigold text-ink hover:bg-marigold-dark"
                      : "bg-ink text-paper hover:bg-ink-2"
                  }`}
                >
                  Start Free Trial
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
