import CopyButton from "./CopyButton";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
      {/* aurora glow field */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[130px] animate-aurora" />
        <div className="absolute right-[8%] top-[18%] h-[360px] w-[360px] rounded-full bg-pink/20 blur-[120px] animate-aurora" />
        <div className="absolute left-[6%] top-[36%] h-[320px] w-[320px] rounded-full bg-brand-400/15 blur-[120px] animate-aurora" />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 dot-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#waitlist"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/75 backdrop-blur-sm transition hover:border-white/20 hover:text-white"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-bright opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-pink" />
            </span>
            v0.1.0 · self-hostable · MIT
            <span className="text-white/40 transition group-hover:translate-x-0.5">
              →
            </span>
          </a>

          <h1 className="mt-7 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            Self-hostable LLM client
            <br />
            for <span className="text-gradient">restaurant tech.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/60 md:text-lg">
            A thin Python library that talks to any OpenAI-compatible{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-brand-200">
              /v1/chat/completions
            </code>{" "}
            endpoint — with menu Q&amp;A, dish classification, and order parsing
            built on top. No vendor lock-in. No egress you don&apos;t control.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#install"
              className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-ink shadow-xl shadow-brand-900/30 transition-transform hover:scale-[1.03] active:scale-95"
            >
              Install chenki
            </a>
            <a
              href="#playground"
              className="rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Try it live →
            </a>
          </div>
        </div>

        {/* floating terminal card */}
        <div className="relative mx-auto mt-16 max-w-2xl md:mt-20">
          <div className="absolute -inset-x-6 -top-6 -bottom-6 -z-10 rounded-3xl bg-gradient-to-b from-brand-600/20 to-transparent blur-2xl" />
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-soft/90 shadow-2xl shadow-black/60 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-white/40">
                quickstart.py
              </span>
              <div className="ml-auto">
                <CopyButton text={CODE} />
              </div>
            </div>
            <pre className="code-scroll overflow-x-auto px-5 py-5 text-left font-mono text-[13px] leading-relaxed md:text-sm">
              <code dangerouslySetInnerHTML={{ __html: HIGHLIGHTED }} />
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

const CODE = `from chenki import ChenkiClient

client = ChenkiClient()            # free HF Space by default
answer = client.ask_about_menu(
    menu, "any nut-free desserts?"
)
print(answer.text)`;

// hand-rolled, dependency-free syntax highlight
const HIGHLIGHTED = `<span style="color:#c084fc">from</span> <span style="color:#e7e5f0">chenki</span> <span style="color:#c084fc">import</span> <span style="color:#93c5fd">ChenkiClient</span>

<span style="color:#e7e5f0">client</span> <span style="color:#f472b6">=</span> <span style="color:#93c5fd">ChenkiClient</span>()            <span style="color:#6b7280"># free HF Space by default</span>
<span style="color:#e7e5f0">answer</span> <span style="color:#f472b6">=</span> <span style="color:#e7e5f0">client</span>.<span style="color:#a78bfa">ask_about_menu</span>(
    <span style="color:#e7e5f0">menu</span>, <span style="color:#fbbf24">"any nut-free desserts?"</span>
)
<span style="color:#a78bfa">print</span>(<span style="color:#e7e5f0">answer</span>.<span style="color:#e7e5f0">text</span>)`;
