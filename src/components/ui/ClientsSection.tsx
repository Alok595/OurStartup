"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EASE } from "@/components/ui/motion";

type Client = {
  name: string;
  url: string;
  logo: string;
  tagline: string;
};

// Add new clients here — drop the logo into /public/images/clients/.
const CLIENTS: Client[] = [
  {
    name: "Apex Info Services",
    url: "https://www.apexinfoservices.in/",
    logo: "/images/clients/apex-info-services.jpg",
    tagline: "Manpower & field ops · PAN-India",
  },
  {
    name: "Adwika Luxe at 23",
    url: "https://www.adwikaluxe.in/",
    logo: "/images/clients/adwika-luxe.png",
    tagline: "Luxury serviced stays · Kolkata",
  },
];

export default function ClientsSection() {
  return (
    <section aria-label="Our clients" className="relative border-y border-[var(--edge)] bg-[var(--paper)]">
      <div className="mx-auto flex max-w-[1400px] flex-col lg:min-h-[65vh] lg:flex-row lg:items-stretch">
        <div className="flex flex-none flex-col justify-center border-b border-[var(--edge)] px-5 py-10 sm:px-8 lg:w-[34%] lg:border-b-0 lg:border-r lg:py-16">
          <p className="label flex items-center gap-2 text-[var(--sub)]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--lime)]" /> Our clients
          </p>
          <h2 className="f-display mt-4 text-6xl leading-[0.9] text-[var(--ink)] sm:text-7xl lg:text-8xl">
            Trusted <br className="hidden lg:block" />
            <span className="f-serif text-[var(--accent)]">by.</span>
          </h2>
          <p className="mt-6 max-w-xs text-[var(--sub)]">
            Real businesses, live in production. Tap a logo to visit their site.
          </p>
        </div>

        <ul data-lenis-prevent className="no-scrollbar flex flex-1 overflow-x-auto">
          {CLIENTS.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="w-[80vw] flex-none border-r border-[var(--edge)] last:border-r-0 sm:w-auto sm:flex-1"
            >
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${c.name} website`}
                className="group relative flex h-full flex-col items-center justify-center gap-6 px-6 py-12 text-center transition-colors duration-300 hover:bg-[var(--bg)] sm:px-10 lg:py-16"
              >
                <span
                  aria-hidden
                  className="absolute right-6 top-6 text-2xl text-[var(--ink)] transition-all duration-300 group-hover:rotate-45 group-hover:text-[var(--accent)]"
                >
                  ↑
                </span>
                <span className="relative h-32 w-full max-w-[260px] transition-transform duration-500 group-hover:scale-110 sm:h-40 lg:h-48">
                  <Image
                    src={c.logo}
                    alt={`${c.name} logo`}
                    fill
                    sizes="(min-width: 1024px) 260px, 60vw"
                    className="object-contain mix-blend-multiply dark:mix-blend-normal"
                  />
                </span>
                <span>
                  <span className="f-display block text-2xl leading-tight text-[var(--ink)] sm:text-3xl">{c.name}</span>
                  <span className="label mt-2 block !text-[11px] text-[var(--sub)]">{c.tagline}</span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
