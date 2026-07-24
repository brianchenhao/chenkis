const nav = [
  { href: "https://github.com/brianchenhao/chenki", label: "GitHub" },
  { href: "https://docs.chenki.com", label: "Docs" },
  { href: "https://pypi.org/project/chenki", label: "PyPI" },
  {
    href: "https://huggingface.co/spaces/brianchenhao/chenki-llm",
    label: "HF Space",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-brand-600 to-pink text-xs font-bold text-white">
            c
          </span>
          <span className="font-mono text-sm text-white/70">
            chenki · MIT licensed
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm">
          {nav.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener"
              className="text-white/50 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mt-8 text-center font-mono text-xs text-white/25">
        © {new Date().getFullYear()} chenki — self-hostable LLM client for
        restaurant tech.
      </p>
    </footer>
  );
}
