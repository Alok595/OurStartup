"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Arrow, CountUp, EASE, Reveal, Spark, SplitWords, spotlightMove } from "@/components/ui/motion";

type Stat = { value: string; sub: string; title: string; body: string; tag: string; hover: string };

const STATS: Stat[] = [
  {
    value: "15+",
    sub: "shipped in 30 days",
    title: "Websites developed last month",
    body: "Web apps, marketing platforms and business systems deployed with sub-second load times.",
    tag: "Delivery velocity",
    hover: "#6EE7B7",
  },
  {
    value: "₹1L+",
    sub: "₹1,00,000+ unlocked",
    title: "Revenue generated through our software",
    body: "Bookings, transactions and enterprise growth driven by the systems we built for clients.",
    tag: "Business impact",
    hover: "#A7F3D0",
  },
  {
    value: "90%+",
    sub: "organic discovery",
    title: "Customers returning via Google",
    body: "Repeat visitors and organic acquisition through semantic SEO, clean metadata and top rankings.",
    tag: "Search",
    hover: "#5EEAD4",
  },
  {
    value: "3x",
    sub: "rapid sprints",
    title: "Faster go-to-market",
    body: "Concept to production in weeks — about a third of the usual agency timeline.",
    tag: "Speed",
    hover: "#6EE7B7",
  },
  {
    value: "99.9%",
    sub: "zero-downtime deploys",
    title: "Production uptime",
    body: "Fault-tolerant cloud infrastructure that holds steady through traffic spikes.",
    tag: "Reliability",
    hover: "#99F6E4",
  },
  {
    value: "4.9★",
    sub: "across 25+ clients",
    title: "Client satisfaction score",
    body: "Build quality and post-launch support that founders keep rating five stars.",
    tag: "Trust",
    hover: "#6EE7B7",
  },
];

export default function StatsSection() {
  return (
    <section className="relative bg-[var(--bg)] px-3 py-6 sm:px-5">
      <div className="panel-emerald halftone relative overflow-hidden !rounded-[32px] px-5 py-16 sm:px-10 sm:py-24">
      <div aria-hidden className="aurora right-[-10%] top-[-30%] h-[60%] w-[50%] bg-[#34D399] opacity-25" />
      <Spark size={220} color="rgba(255,255,255,0.06)" className="spin-slow pointer-events-none absolute -right-16 top-10" />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="label flex items-center gap-2 text-white/70">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--yolk)]" /> (03) The receipts
              </p>
            </Reveal>
            <h2 className="f-display mt-6 text-[11vw] sm:text-7xl lg:text-[6.2rem]">
              <SplitWords text="Numbers," />
              <br />
              <span className="f-serif text-[1.05em] text-[#A7F3D0]">
                <SplitWords text="not adjectives." delay={0.15} />
              </span>
            </h2>
          </div>
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-lg text-white/80">Every figure below comes from live client projects, not a pitch deck.</p>
            <Link href="/projects" className="btn btn-paper mt-6">
              See the proof <Arrow size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: EASE }}
              onPointerMove={spotlightMove}
              className="spotlight group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.09] sm:p-8"
            >
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="label opacity-70">{s.tag}</span>
                  <span className="label opacity-50">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <CountUp value={s.value} className="f-display mt-6 block text-6xl tabular-nums sm:text-7xl" />
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.3 + (i % 3) * 0.1, ease: EASE }}
                  className="mt-3 block h-px w-full origin-left bg-[linear-gradient(90deg,#A7F3D0,transparent)]"
                />
                <p className="f-serif mt-2 text-2xl opacity-80">{s.sub}</p>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed opacity-75">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
