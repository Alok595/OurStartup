"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASE, Reveal, ScrollLine, SplitWords } from "@/components/ui/motion";

const STEPS = [
  { n: "01", title: "Talk", body: "One call. We learn your goals, users and budget, then send a fixed-price plan." },
  { n: "02", title: "Sketch", body: "Wireframes and a clickable prototype. You approve the look before we build it." },
  { n: "03", title: "Build", body: "Two-week sprints. A live staging link and a demo every Friday." },
  { n: "04", title: "Launch", body: "Go live, tune speed, and stay on for 90 days of free fixes." },
];

export default function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="label flex items-center gap-2 text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> How we work
              </p>
            </Reveal>
            <h2 className="f-display mt-5 text-[12vw] text-[var(--ink)] sm:text-7xl lg:text-[5.4rem]">
              <SplitWords text="Four steps." />
              <span className="block">
                <span className="f-serif text-grad pr-[0.06em]">No surprises.</span>
              </span>
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--sub)]">
                A simple, transparent rhythm from first call to launch day, so you always know what happens next.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="relative lg:col-span-7">
          <ScrollLine className="bottom-6 left-[27px] top-6 sm:left-[31px]" />
          {STEPS.map((s, i) => (
            <Step key={s.n} s={s} i={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({ s, i }: { s: (typeof STEPS)[number]; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "0px 0px -45% 0px" });
  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
      className="relative flex gap-6 pb-10 last:pb-0 sm:gap-8"
    >
      <span
        className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-all duration-700 ease-[var(--ease-out)] sm:h-16 sm:w-16 ${
          lit
            ? "scale-100 border-transparent text-white shadow-[0_12px_30px_-8px_rgba(5,150,105,0.6)] [background:var(--grad)]"
            : "scale-90 border-[var(--edge)] bg-[var(--paper)] text-[var(--sub)]"
        }`}
      >
        <span className="f-mono">{s.n}</span>
      </span>
      <div
        className={`flex-1 rounded-3xl border p-6 transition-all duration-700 ease-[var(--ease-out)] sm:p-8 ${
          lit ? "border-[var(--line)] bg-[var(--paper)] soft-md" : "border-transparent bg-transparent"
        }`}
      >
        <h3 className="f-display-narrow text-3xl text-[var(--ink)] sm:text-4xl">{s.title}</h3>
        <p className="mt-3 max-w-lg text-[16.5px] leading-relaxed text-[var(--sub)]">{s.body}</p>
      </div>
    </motion.li>
  );
}
