import Reveal from "./Reveal";

export default function Playground() {
  return (
    <section id="playground" className="relative py-24">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[420px] max-w-4xl rounded-full bg-brand-700/15 blur-[140px]" />
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-300">
            Live backend
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Try it right here.
          </h2>
          <p className="mt-4 text-white/55">
            The default backend is a free Hugging Face Space running{" "}
            <span className="text-white/80">Qwen 2.5 1.5B Instruct</span>{" "}
            (Q4_K_M) behind{" "}
            <code className="font-mono text-sm text-brand-200">llama.cpp</code>.
            Cold start ~30&nbsp;s; ~20&nbsp;tok/s after.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="grad-border overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
            <div className="flex items-center gap-2 border-b border-white/5 bg-ink-soft px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-white/40">
                brianchenhao-chenki-llm.hf.space
              </span>
            </div>
            <iframe
              src="https://brianchenhao-chenki-llm.hf.space"
              title="chenki-llm playground"
              className="h-[600px] w-full border-0 bg-white"
              loading="lazy"
            />
          </div>
        </Reveal>

        <p className="mt-4 text-center text-sm text-white/40">
          Embedded from{" "}
          <a
            href="https://huggingface.co/spaces/brianchenhao/chenki-llm"
            target="_blank"
            rel="noopener"
            className="text-white/60 underline decoration-white/20 underline-offset-4 transition hover:text-white"
          >
            huggingface.co/spaces/brianchenhao/chenki-llm
          </a>
        </p>
      </div>
    </section>
  );
}
