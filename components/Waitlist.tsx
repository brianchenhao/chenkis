"use client";

import { useState } from "react";
import Reveal from "./Reveal";

type Status = "idle" | "loading" | "success" | "already" | "error";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }

      if (data.already) {
        setStatus("already");
        setMessage("You're already on the list — see you at launch.");
      } else {
        setStatus("success");
        setMessage("You're in. We'll email you when chenki.com opens up.");
      }
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Try again in a moment.");
    }
  }

  const done = status === "success" || status === "already";

  return (
    <section id="waitlist" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="grad-border relative overflow-hidden rounded-3xl px-8 py-14 text-center md:px-16 md:py-20">
          <div className="pointer-events-none absolute inset-0 -z-10 dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-[560px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[110px]" />

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-300">
            chenki.com · coming soon
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Be first in line.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/60">
            Hosted playground, managed endpoints, and a proper dashboard are on
            the way. Drop your email and we&apos;ll let you in early.
          </p>

          {done ? (
            <div className="mx-auto mt-9 max-w-md rounded-xl border border-brand-400/30 bg-brand-500/10 px-5 py-4 text-brand-100">
              <span className="mr-2">✓</span>
              {message}
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@restaurant.com"
                autoComplete="email"
                className="w-full flex-1 rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-brand-400/60 focus:bg-white/8"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Joining…" : "Join waitlist"}
              </button>
            </form>
          )}

          {status === "error" && (
            <p className="mt-3 text-sm text-pink-bright">{message}</p>
          )}

          <p className="mt-5 text-xs text-white/35">
            No spam. One email at launch, then nothing else.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
