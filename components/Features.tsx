import Reveal from "./Reveal";

const features = [
  {
    tag: "ask_about_menu",
    title: "Menu Q&A",
    body: "Answer guest questions against your menu — allergens, pairings, substitutions — grounded in your data, not the model's guesses.",
    span: "md:col-span-2",
    glyph: "🍽️",
  },
  {
    tag: "classify_dish",
    title: "Dish classification",
    body: "Tag dishes by cuisine, course, dietary flags. Returns typed dataclasses.",
    span: "",
    glyph: "🏷️",
  },
  {
    tag: "parse_order_text",
    title: "Order parsing",
    body: "Turn free-text orders into structured line items.",
    span: "",
    glyph: "🧾",
  },
  {
    tag: "prompt-injection-safe",
    title: "Safe by default",
    body: "Helpers wrap user text in guarded prompts, so a hostile menu note can't hijack the model.",
    span: "md:col-span-2",
    glyph: "🛡️",
  },
];

export default function Features() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-300">
            Restaurant-domain helpers
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Not another chat wrapper.
          </h2>
          <p className="mt-4 text-white/55">
            The primitives a restaurant actually ships — typed, testable, and
            built on top of any model you point it at.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal
              key={f.tag}
              delay={i * 80}
              className={`group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition duration-300 hover:border-brand-400/30 hover:bg-white/[0.04] ${f.span}`}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl transition group-hover:bg-pink/10" />
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-xl">
                {f.glyph}
              </div>
              <code className="font-mono text-xs text-brand-300">{f.tag}</code>
              <h3 className="mt-1.5 text-lg font-semibold text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {f.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
