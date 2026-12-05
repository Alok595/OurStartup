"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LinkedinIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { Arrow, EASE, Magnetic, Marquee, Spark, isAdminRoute } from "@/components/ui/motion";

const SITEMAP = [
  { href: "/erp", label: "ERP Systems" },
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const WORDMARK = "GENZDEVWORKS".split("");

export default function Footer() {
  const pathname = usePathname();
  if (isAdminRoute(pathname)) return null;

  return (
    <footer className="panel-emerald halftone relative overflow-hidden !rounded-none !rounded-t-[40px]">
      <div aria-hidden className="aurora right-[-10%] top-[-20%] h-[60%] w-[45%] bg-[#34D399] opacity-30" />
      <div aria-hidden className="aurora bottom-[-30%] left-[-10%] h-[60%] w-[50%] bg-black opacity-30 [animation-delay:-8s]" />
      {/* Running headline */}
      <div className="relative border-b border-white/15 py-5 sm:py-8">
        <Marquee speed={38}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8 pr-8">
              <span className="f-display whitespace-nowrap text-[13vw] sm:text-[6.5vw]">Let&apos;s talk</span>
              <Spark size={40} color="#A7F3D0" className="spin-slow shrink-0" />
              <span
                className="f-serif whitespace-nowrap text-[13vw] text-white/70 sm:text-[6.5vw]"
              >
                build something great
              </span>
              <Spark size={40} color="#34D399" className="spin-slow shrink-0" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label flex items-center gap-2 text-[#A7F3D0]"><span className="h-1.5 w-1.5 rounded-full bg-[#A7F3D0]" /> Got an idea?</p>
            <h2 className="f-display mt-5 text-5xl sm:text-6xl lg:text-7xl">
              Bring it.
              <br />
              <span className="f-serif text-[1.08em] font-normal tracking-normal text-[#A7F3D0]">we&apos;ll make it real.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-white/75">
              Two-minute brief, one real human on the other end, and a reply within 24 hours.
            </p>
            <Magnetic className="mt-9 inline-block">
              <Link href="/contact" className="btn btn-paper !px-7 !py-5">
                Start a project <Arrow size={15} />
              </Link>
            </Magnetic>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="label text-white/50">Sitemap</p>
              <ul className="mt-5 flex flex-col gap-3">
                {SITEMAP.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-wipe text-lg font-semibold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label text-white/50">Say hi</p>
              <ul className="mt-5 flex flex-col gap-3 text-[15px]">
                <li>
                  <a href="mailto:genzdevworks@gmail.com" className="link-wipe break-all font-semibold">
                    genzdevworks@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+916202585952" className="link-wipe font-semibold">
                    +91 6202 585 952
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/916202585952" target="_blank" rel="noopener noreferrer" className="link-wipe font-semibold">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="label text-white/50">Follow</p>
              <div className="mt-5 flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/5 transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#047857]"
                >
                  <InstagramIcon width={20} height={20} />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/5 transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#047857]"
                >
                  <LinkedinIcon width={20} height={20} />
                </a>
              </div>
              <p className="mt-6 text-sm text-white/60">Remote-first. Shipping worldwide from India.</p>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mt-12 select-none overflow-hidden" aria-hidden>
          <div className="flex w-full items-center justify-between">
            {WORDMARK.map((c, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%", opacity: 0, filter: "blur(12px)" }}
                whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: i * 0.045, ease: EASE }}
                className="f-display inline-block text-[6.6vw] sm:text-[6.9vw] md:text-[7.1vw] lg:text-[7.3vw] leading-[0.85] text-white/90 transition-all duration-500 hover:-translate-y-2 hover:text-[#A7F3D0] 2xl:text-[100px]"
              >
                {c}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/20 py-6 text-[13px] text-white/60 sm:flex-row sm:items-center">
          <p className="f-mono">© {new Date().getFullYear()} GenZDevWorks — built by hand, not by template.</p>
          <div className="f-mono flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
