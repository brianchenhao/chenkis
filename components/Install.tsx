import CopyButton from "./CopyButton";
import Reveal from "./Reveal";

const INSTALL = "pip install chenki";

const QUICKSTART_HTML = `<span style="color:#c084fc">from</span> <span style="color:#e7e5f0">chenki</span> <span style="color:#c084fc">import</span> <span style="color:#93c5fd">ChenkiClient</span><span style="color:#e7e5f0">,</span> <span style="color:#93c5fd">Message</span>

<span style="color:#e7e5f0">client</span> <span style="color:#f472b6">=</span> <span style="color:#93c5fd">ChenkiClient</span>()
<span style="color:#e7e5f0">reply</span> <span style="color:#f472b6">=</span> <span style="color:#e7e5f0">client</span>.<span style="color:#a78bfa">chat</span>([<span style="color:#93c5fd">Message</span>(<span style="color:#e7e5f0">role</span><span style="color:#f472b6">=</span><span style="color:#fbbf24">"user"</span><span style="color:#e7e5f0">,</span> <span style="color:#e7e5f0">content</span><span style="color:#f472b6">=</span><span style="color:#fbbf24">"Hello!"</span>)])
<span style="color:#a78bfa">print</span>(<span style="color:#e7e5f0">reply</span>.<span style="color:#e7e5f0">text</span>)`;

const QUICKSTART_RAW = `from chenki import ChenkiClient, Message

client = ChenkiClient()
reply = client.chat([Message(role="user", content="Hello!")])
print(reply.text)`;

export default function Install() {
  return (
    <section id="install" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-300">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Install in one line.
          </h2>
          <p className="mt-4 text-white/55">
            One runtime dependency (
            <code className="font-mono text-sm text-brand-200">httpx</code>).
            Python 3.10+.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-ink-soft px-5 py-4 font-mono text-sm shadow-lg shadow-black/40">
            <span className="overflow-x-auto">
              <span className="select-none text-pink">$ </span>
              <span className="text-white">{INSTALL}</span>
            </span>
            <CopyButton text={INSTALL} />
          </div>
        </Reveal>

        <Reveal delay={180} className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white/80">
              30-second example
            </h3>
            <CopyButton text={QUICKSTART_RAW} />
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-soft shadow-lg shadow-black/40">
            <pre className="code-scroll overflow-x-auto px-5 py-5 font-mono text-[13px] leading-relaxed md:text-sm">
              <code dangerouslySetInnerHTML={{ __html: QUICKSTART_HTML }} />
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
