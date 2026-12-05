"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, X } from "lucide-react";
import { EASE, Reveal, SplitWords } from "@/components/ui/motion";

type Testimonial = { quote: string; name: string; role: string; rating: number };

const FALLBACK: Testimonial[] = [
  {
    quote:
      "They didn't just build our platform — they fundamentally rethought how our product should work. The attention to detail and engineering quality is simply unmatched.",
    name: "Sarah Jenkins",
    role: "CTO, TechFlow Inc.",
    rating: 5,
  },
  {
    quote: "Our conversion rate tripled within two months of launching. Their team operates with an intense focus on both aesthetics and raw performance.",
    name: "Marcus Aurelius",
    role: "Founder, Stoic Commerce",
    rating: 5,
  },
  {
    quote: "Working with them was the best technical decision we made this year. They delivered a complex real-time dashboard ahead of schedule.",
    name: "Elena Rodriguez",
    role: "Product Lead, FinSight",
    rating: 5,
  },
];

const CARD_COLORS = ["#6EE7B7", "#34D399", "#A7F3D0", "#5EEAD4", "#6EE7B7", "#99F6E4"];

export default function WorkstationSection() {
  const [idx, setIdx] = useState(0);
  const [items, setItems] = useState<Testimonial[]>(FALLBACK);
  const [paused, setPaused] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", content: "", rating: 5 });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/testimonials");
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setItems(
            data.map((d: { content: string; name: string; company?: string; rating?: number }) => ({
              quote: d.content,
              name: d.name,
              role: d.company || "Client",
              rating: d.rating || 5,
            }))
          );
        }
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  useEffect(() => {
    if (paused || modalOpen) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % items.length), 6500);
    return () => clearInterval(t);
  }, [items.length, paused, modalOpen]);

  const go = (d: number) => setIdx((p) => (p + d + items.length) % items.length);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.content) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setModalOpen(false);
          setSuccess(false);
          setForm({ name: "", company: "", content: "", rating: 5 });
        }, 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const t = items[idx];
  const color = CARD_COLORS[idx % CARD_COLORS.length];

  return (
    <section className="relative overflow-hidden border-t border-[var(--edge)] bg-[var(--bg)] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="label flex items-center gap-2 text-[var(--sub)]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--sky)]" /> (05) Client stories
              </p>
            </Reveal>
            <h2 className="f-display mt-6 text-[11vw] text-[var(--ink)] sm:text-7xl lg:text-[6.2rem]">
              <SplitWords text="Kind" />{" "}
              <span className="f-serif text-[var(--accent)]">
                <SplitWords text="words." delay={0.12} />
              </span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <button onClick={() => setModalOpen(true)} className="btn btn-yolk">
              + Add your story
            </button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Quote stack */}
          <div className="relative lg:col-span-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <motion.div
              aria-hidden
              animate={{ y: idx % 2 ? 28 : 24, scale: 0.92 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="absolute inset-0 rounded-[28px] border border-[var(--line)] bg-[var(--paper)] opacity-50"
            />
            <motion.div
              aria-hidden
              animate={{ y: idx % 2 ? 14 : 12, scale: 0.96 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="absolute inset-0 rounded-[28px] border border-[var(--line)] bg-[var(--paper)] opacity-80"
            />
            <div className="relative min-h-[340px] overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--paper)] p-7 soft-lg sm:min-h-[320px] sm:p-10">
              <span aria-hidden className="f-serif text-grad pointer-events-none absolute -top-6 right-6 select-none text-[11rem] leading-none opacity-60">
                &rdquo;
              </span>
              <AnimatePresence mode="wait">
                <motion.figure
                  key={idx}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative flex h-full flex-col justify-between gap-10"
                >
                  <blockquote className="f-display-narrow text-2xl leading-[1.18] text-[var(--ink)] sm:text-[2rem]">{t?.quote}</blockquote>
                  <figcaption className="flex flex-wrap items-center gap-4">
                    <span className="f-display grid h-14 w-14 place-items-center rounded-full text-2xl text-[#03120D]" style={{ backgroundColor: color }}>
                      {t?.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-lg font-semibold text-[var(--ink)]">{t?.name}</span>
                      <span className="label text-[var(--sub)]">{t?.role}</span>
                    </span>
                    <span className="ml-auto flex gap-1" aria-label={`${t?.rating} out of 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="text-lg leading-none" style={{ color: i < (t?.rating ?? 5) ? "#10B981" : "var(--edge)" }}>★</span>
                      ))}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          {/* Index */}
          <div className="flex flex-col lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[var(--edge)] pb-4">
              <span className="f-display text-5xl tabular-nums text-[var(--ink)]">
                {String(idx + 1).padStart(2, "0")}
                <span className="text-xl text-[var(--sub)]">/{String(items.length).padStart(2, "0")}</span>
              </span>
              <div className="flex gap-2">
                <button onClick={() => go(-1)} aria-label="Previous story" className="grid h-12 w-12 place-items-center rounded-full border border-[var(--edge)] text-[var(--ink)] transition-all duration-300 hover:-translate-x-0.5 hover:bg-[var(--ink)] hover:text-[var(--bg)]">
                  ←
                </button>
                <button onClick={() => go(1)} aria-label="Next story" className="grid h-12 w-12 place-items-center rounded-full text-white transition-all duration-300 [background:var(--grad)] hover:translate-x-0.5 hover:shadow-[0_10px_24px_-8px_rgba(5,150,105,0.6)]">
                  →
                </button>
              </div>
            </div>
            <ul className="mt-2 max-h-[300px] overflow-y-auto no-scrollbar" data-lenis-prevent>
              {items.map((it, i) => (
                <li key={`${it.name}-${i}`}>
                  <button
                    onClick={() => setIdx(i)}
                    className={`group flex w-full items-center justify-between gap-3 border-b border-[var(--line)] py-4 text-left transition-colors ${
                      i === idx ? "text-[var(--ink)]" : "text-[var(--sub)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="h-2 w-2 rounded-full transition-colors"
                        style={{ backgroundColor: i === idx ? CARD_COLORS[i % CARD_COLORS.length] : "transparent" }}
                      />
                      <span className="text-lg font-semibold">{it.name}</span>
                    </span>
                    <span className="label truncate text-right opacity-70">{it.role}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Submit modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4" data-lenis-prevent>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !submitting && setModalOpen(false)}
              className="absolute inset-0 bg-[#0A1F17]/70"
            />
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: 30, rotate: 2 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="relative w-full max-w-md overflow-hidden border border-[var(--line)] bg-[var(--paper)] soft-lg"
            >
              {success ? (
                <div className="flex flex-col items-center px-8 py-14 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--mint)] text-[#03120D]">
                    <Check size={30} strokeWidth={3} />
                  </span>
                  <h3 className="f-display mt-6 text-3xl text-[var(--ink)]">Got it!</h3>
                  <p className="mt-2 text-[var(--sub)]">Thanks for sharing. It&apos;ll go live once we review it.</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5 text-[var(--ink)]">
                    <h3 className="f-display-narrow text-xl">Share your story</h3>
                    <button onClick={() => setModalOpen(false)} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full border border-[var(--edge)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]">
                      <X size={16} strokeWidth={3} />
                    </button>
                  </div>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
                    <Field label="Your name *">
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field" />
                    </Field>
                    <Field label="Company / role">
                      <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="field" placeholder="Optional" />
                    </Field>
                    <Field label="Rating *" group>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setForm({ ...form, rating: s })}
                            aria-label={`${s} stars`}
                            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--edge)] text-sm font-bold transition-transform hover:-translate-y-0.5"
                            style={{ backgroundColor: s <= form.rating ? "var(--yolk)" : "transparent", color: s <= form.rating ? "#0A1F17" : "var(--sub)" }}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </Field>
                    <Field label="Your review *">
                      <textarea
                        required
                        rows={4}
                        value={form.content}
                        onChange={(e) => setForm({ ...form, content: e.target.value })}
                        className="field resize-none"
                        placeholder="What was it like working with us?"
                      />
                    </Field>
                    <button type="submit" disabled={submitting} className="btn btn-ink mt-1 w-full">
                      {submitting ? <Loader2 size={16} className="animate-spin" /> : "Submit story →"}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Field({ label, children, group = false }: { label: string; children: React.ReactNode; group?: boolean }) {
  const Tag = group ? "div" : "label";
  return (
    <Tag className="flex flex-col gap-2" role={group ? "group" : undefined} aria-label={group ? label : undefined}>
      <span className="label text-[var(--sub)]">{label}</span>
      {children}
    </Tag>
  );
}
