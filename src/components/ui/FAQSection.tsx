"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/motion";

export type FAQItem = { q: string; a: string };

export default function FAQSection({ faqs, title = "Frequently asked" }: { faqs: FAQItem[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <p className="label text-[var(--sub)]">FAQ</p>
        <h2 className="f-display-narrow mt-4 text-4xl leading-[1.02] text-[var(--ink)] sm:text-5xl">{title}</h2>
        <p className="mt-4 max-w-xs text-[var(--sub)]">
          Still curious?{" "}
          <a href="/contact" className="link-wipe font-semibold text-[var(--ink)]">
            Ask us directly
          </a>
          .
        </p>
      </Reveal>

      <div className="flex flex-col gap-3 lg:col-span-8">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl border transition-all duration-500 ease-[var(--ease-out)] ${
                isOpen ? "border-[var(--line)] bg-[var(--paper)] soft-md" : "border-[var(--line)] bg-transparent hover:bg-[var(--paper)]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
              >
                <span className={`label transition-colors duration-300 ${isOpen ? "text-[var(--accent)]" : "text-[var(--sub)]"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-lg font-semibold text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">{faq.q}</span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-out)] ${
                    isOpen ? "text-white [background:var(--grad)] shadow-[0_8px_20px_-6px_rgba(5,150,105,0.6)]" : "border border-[var(--edge)] text-[var(--ink)] group-hover:border-[var(--accent)]"
                  }`}
                >
                  <motion.svg animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 4v16M4 12h16" />
                  </motion.svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <motion.p
                      initial={{ y: -8, filter: "blur(4px)" }}
                      animate={{ y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="max-w-2xl pb-7 pl-[3.6rem] pr-6 text-[16px] leading-relaxed text-[var(--sub)] sm:pl-[4.6rem]"
                    >
                      {faq.a}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
