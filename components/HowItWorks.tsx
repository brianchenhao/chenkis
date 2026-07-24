import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Install the client",
    body: "pip install chenki. One runtime dep (httpx). No vendor SDK lock-in.",
  },
  {
    n: "02",
    title: "Point at any OpenAI-compatible endpoint",
    body: "ChenkiClient() defaults to the free chenki-llm Space. Or pass your own — Ollama, vLLM, llama.cpp, LM Studio, or OpenAI itself.",
  },
  {
    n: "03",
    title: "Use the restaurant helpers",
    body: "ask_about_menu, classify_dish, parse_order_text — typed dataclasses, prompt-injection-safe by default.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-300">
            Architecture
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            How it works.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 90}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-6"
            >
              <span className="font-mono text-3xl font-bold text-gradient">
                {s.n}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {s.body}
              </p>
            </Reveal>
          ))}
        </div>

        {/* diagram */}
        <Reveal delay={120} className="mt-12">
          <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
            <div className="rounded-2xl border border-white/10 bg-ink-soft p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-white/40">
                Your app
              </p>
              <p className="mt-2 font-semibold text-white">Adopter&apos;s Python</p>
              <ul className="mt-3 space-y-1.5 font-mono text-sm text-brand-200">
                <li>ChenkiClient</li>
                <li>ask_about_menu</li>
                <li>classify_dish</li>
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center gap-1 px-2 text-white/40">
              <span className="hidden font-mono text-[10px] md:block">HTTPS</span>
              <span className="text-2xl md:rotate-0">→</span>
              <span className="hidden font-mono text-[10px] md:block">
                /v1/chat
              </span>
            </div>

            <div className="rounded-2xl border border-brand-400/25 bg-gradient-to-br from-brand-900/40 to-ink-soft p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-brand-300">
                chenki-llm · HF Space
              </p>
              <p className="mt-2 font-semibold text-white">Any OpenAI backend</p>
              <ul className="mt-3 space-y-1.5 font-mono text-sm text-pink-bright">
                <li>Qwen 2.5 1.5B Q4_K_M</li>
                <li>llama.cpp :server</li>
                <li>OpenAI-compatible API</li>
              </ul>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-white/45">
            Self-hosters deploy their own Space with the included{" "}
            <code className="font-mono text-brand-200">server/Dockerfile</code> —
            same image, same API, zero third-party egress.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
