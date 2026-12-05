"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Arrow, EASE, Marquee, Reveal, Spark } from "@/components/ui/motion";
import { ErpCardCompact } from "@/components/ui/ErpCard";
import { ERP_CUSTOMISE } from "@/lib/erp";
import type { ProjectItem } from "@/lib/portfolio";

/**
 * Homepage spotlight for our ERP products — sits right before "Six things".
 * Left: every ERP as a small card in a vertically scrolling box (home-marked first). Right: customisation card.
 */
export default function ErpSection({ erps }: { erps: ProjectItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  if (erps.length === 0) return null;

  const slide = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const sorted = [...erps].sort((a, b) => Number(!!b.erpFeatured) - Number(!!a.erpFeatured));

  return (
    <section id="erp" className="relative overflow-hidden bg-[var(--bg)] px-5 py-20 text-[var(--ink)] sm:px-8 sm:py-28">
      <div aria-hidden className="ruled pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_70%_30%,#000_10%,transparent_65%)]" />
      <div aria-hidden className="aurora right-[-10%] top-[5%] h-[480px] w-[480px] bg-[#34D399] opacity-[0.14]" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="label flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> <span className="text-[var(--accent)]">ERP Systems — ready to run</span>
            </p>
            <h2 className="f-display mt-5 text-[11vw] sm:text-7xl lg:text-[5.6rem]">
              Run your business. <span className="f-serif text-grad pr-[0.06em]">not spreadsheets.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/erp" className="btn btn-ink">
              All ERP systems <Arrow size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-12">
          {/* Scrolling list of ERPs */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden border border-[var(--line)] bg-[var(--paper)] soft-lg">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3.5 text-[var(--ink)]">
                <span className="label flex items-center gap-2 !text-[11px]"><span className="ping-soft h-2 w-2 rounded-full bg-[var(--accent)]" /> Our ERPs</span>
                <span className="flex items-center gap-3">
                  <span className="label !text-[10px] text-[var(--sub)]">
                    {String(sorted.length).padStart(2, "0")} live
                    {sorted.length > 1 && <span className="lg:hidden"> · swipe →</span>}
                  </span>
                  {sorted.length > 1 && (
                    <span className="hidden gap-1.5 sm:flex lg:hidden">
                      <button type="button" onClick={() => slide(-1)} aria-label="Previous ERP" className="grid h-8 w-8 place-items-center rounded-full border border-[var(--edge)] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]">
                        ←
                      </button>
                      <button type="button" onClick={() => slide(1)} aria-label="Next ERP" className="grid h-8 w-8 place-items-center rounded-full bg-[var(--ink)] text-[var(--bg)] transition-opacity hover:opacity-85">
                        →
                      </button>
                    </span>
                  )}
                </span>
              </div>
              {/* Phones/tablets: horizontal swipe row (vertical gestures still scroll the page).
                  Desktop: a plain vertical stack that moves with the normal page scroll — no inner scroll box. */}
              <div
                ref={trackRef}
                className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-4 p-4 sm:scroll-px-5 sm:p-5 lg:snap-none lg:flex-col lg:overflow-visible"
              >
                {sorted.map((erp, i) => (
                  <div key={erp._id} className="grid w-[86%] flex-none snap-start sm:w-[78%] lg:w-full">
                    <ErpCardCompact erp={erp} index={i} />
                  </div>
                ))}
                {/* trailing spacer so the last card can snap fully into view */}
                <span aria-hidden className="w-px flex-none lg:hidden" />
              </div>
              <Link href="/erp" className="group label flex items-center justify-center gap-2 border-t border-[var(--line)] py-4 !text-[11px] text-[var(--accent)] transition-colors duration-300 hover:bg-[#34D399]/10">
                Compare all ERPs <Arrow size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          {/* Customisation card */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1, delay: 0.15, ease: EASE }}
            className="panel-cobalt halftone flex flex-col p-7 text-[#ECFDF5] shadow-[0_40px_80px_-30px_rgba(3,18,13,0.6)] sm:p-9 lg:col-span-5"
          >
            <p className="label text-[#6EE7B7]">Made your way</p>
            <h3 className="f-display mt-4 text-4xl sm:text-5xl">
              Customise <span className="f-serif pr-[0.06em] text-[#6EE7B7]">everything.</span>
            </h3>
            <p className="mt-3 text-white/75">Every ERP we ship is shaped around how you work — not the other way round.</p>
            <ul className="mt-6 flex-1 divide-y divide-white/10 border-y border-white/10">
              {ERP_CUSTOMISE.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.07, ease: EASE }}
                  className="flex items-center gap-4 py-3.5 transition-transform duration-300 hover:translate-x-1"
                >
                  <span className="f-mono text-sm text-[#6EE7B7]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] text-white/85">{c}</span>
                </motion.li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-paper mt-7 self-start">
              Get a custom ERP <Arrow size={14} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* customisation ticker */}
      <div className="relative mt-16 -mx-5 border-y border-[var(--line)] py-5 text-[var(--sub)] sm:-mx-8">
        <Marquee speed={40}>
          {["Fully customisable", ...ERP_CUSTOMISE].map((t) => (
            <span key={t} className="flex items-center gap-6 pr-6">
              <span className="f-display-narrow whitespace-nowrap text-xl sm:text-2xl">{t}</span>
              <Spark size={12} color="var(--accent)" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
