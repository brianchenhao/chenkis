"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#install", label: "Install" },
  { href: "#playground", label: "Playground" },
  { href: "#how", label: "How it works" },
  { href: "#waitlist", label: "Waitlist" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/5 bg-ink/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-600 to-pink text-sm font-bold text-white shadow-lg shadow-brand-700/30">
            c
          </span>
          <span className="font-mono text-[15px] font-semibold tracking-tight text-white">
            chenki
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/brianchenhao/chenki"
            target="_blank"
            rel="noopener"
            className="hidden text-sm text-white/60 transition-colors hover:text-white sm:block"
          >
            GitHub
          </a>
          <a
            href="#waitlist"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-ink transition-transform hover:scale-[1.03] active:scale-95"
          >
            Get early access
          </a>
        </div>
      </nav>
    </header>
  );
}
