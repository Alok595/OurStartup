"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Smartphone, Layers, Sparkles, Workflow, PenTool } from "lucide-react";
import { Arrow, EASE, Reveal, SplitWords, Tilt } from "@/components/ui/motion";

const THINGS = [
  { title: "Web apps", body: "Fast sites and portals. Clean code, good SEO, no bloat.", icon: Globe },
  { title: "Mobile", body: "iOS and Android apps in Flutter or React Native, built to feel native.", icon: Smartphone },
  { title: "SaaS", body: "From first sketch to a product with billing, roles and analytics.", icon: Layers },
  { title: "AI tools", body: "Copilots, chatbots and document tools wired into your real data.", icon: Sparkles },
  { title: "Automation", body: "Pipelines and integrations that replace the copy-paste busywork.", icon: Workflow },
  { title: "Branding", body: "Logo, type and colour systems that look the same everywhere.", icon: PenTool },
];

export default function CapabilitiesSection() {
  return (
    <section className="relative bg-[var(--bg)] px-3 py-6 sm:px-5">
      <div className="panel-cobalt relative overflow-hidden !rounded-[32px] px-5 py-16 text-[#ECFDF5] sm:px-10 sm:py-24">
        <div aria-hidden className="aurora left-[-15%] bottom-[-30%] h-[70%] w-[55%] bg-[#059669] opacity-30" />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="label flex items-center gap-2 text-[#6EE7B7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" /> What we do
                </p>
              </Reveal>
              <h2 className="f-display mt-5 text-[12vw] sm:text-7xl lg:text-[5.8rem]">
                <SplitWords text="Six things." />
                <span className="block">
                  <span className="f-serif pr-[0.06em] text-[#6EE7B7]">One team.</span>
                </span>
              </h2>
            </div>
            <Reveal delay={0.1}>
              <Link href="/services" className="btn btn-paper">
                All services <Arrow size={14} />
              </Link>
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {THINGS.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.li
                  key={t.title}
                  initial={{ opacity: 0, y: 50, rotateX: 12 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: EASE }}
                  style={{ transformPerspective: 900 }}
                >
                  <Tilt className="spotlight h-full rounded-3xl">
                    <Link
                      href="/services"
                      className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:border-[#34D399]/40 hover:bg-white/[0.07] sm:p-8"
                    >
                      <span className="flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#34D399]/12 text-[#6EE7B7] ring-1 ring-[#34D399]/25 transition-all duration-500 ease-[var(--ease-out)] group-hover:scale-110 group-hover:bg-[#34D399] group-hover:text-[#03120D]">
                          <Icon size={22} strokeWidth={1.75} />
                        </span>
                        <span className="-translate-x-2 text-[#6EE7B7] opacity-0 transition-all duration-500 ease-[var(--ease-out)] group-hover:translate-x-0 group-hover:opacity-100">
                          <Arrow size={20} />
                        </span>
                      </span>
                      <h3 className="f-display-narrow mt-10 text-3xl">{t.title}</h3>
                      <p className="mt-2 max-w-xs text-[15.5px] leading-relaxed text-white/65 transition-colors duration-500 group-hover:text-white/85">{t.body}</p>
                      <span className="f-mono mt-8 text-xs text-white/30">{String(i + 1).padStart(2, "0")} / 06</span>
                    </Link>
                  </Tilt>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
