"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Arrow } from "@/components/ui/motion";

export type ProjectCardData = {
  _id?: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  color: string;
  liveUrl?: string;
  heroImage?: string;
  badge?: string;
};

export const BADGE_COLORS: Record<string, string> = {
  Premium: "#6EE7B7",
  Featured: "#34D399",
  "Top Choice": "#A7F3D0",
  Enterprise: "#5EEAD4",
  Startup: "#6EE7B7",
};

const MotionLink = motion.create(Link);

export function ProjectCard({ project, index, compact = false }: { project: ProjectCardData; index: number; compact?: boolean }) {
  const color = project.color || "#059669";
  return (
    <article className="card-pop group relative flex h-full flex-col overflow-hidden">
      {project.badge && (
        <span
          className="label absolute right-4 top-4 z-30 rounded-full px-3 py-1.5 !text-[10px] text-[#03120D] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)]"
          style={{ backgroundColor: BADGE_COLORS[project.badge] ?? "#6EE7B7" }}
        >
          {project.badge}
        </span>
      )}

      <MotionLink
        href={`/projects/${project.slug}`}
        prefetch
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: "-60px" }}
        className="relative m-2 mb-0 block aspect-[16/10] overflow-hidden rounded-[18px]"
        style={{ backgroundColor: `${color}22` }}
        aria-label={`View ${project.title}`}
      >
        {project.heroImage ? (
           
          <motion.img
            src={project.heroImage}
            alt={project.title}
            loading="lazy"
            decoding="async"
            variants={{
              hidden: { clipPath: "inset(100% 0 0 0)", scale: 1.15 },
              shown: { clipPath: "inset(0% 0 0 0)", scale: 1 },
            }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-out)] group-hover:!scale-[1.06]"
          />
        ) : (
          <div className="relative grid h-full w-full place-items-center overflow-hidden">
            <div
              className="absolute inset-0 opacity-40"
              style={{ backgroundImage: `radial-gradient(${color} 1.4px, transparent 1.5px)`, backgroundSize: "14px 14px" }}
            />
            <span className="f-display relative text-[22vw] leading-none opacity-90 sm:text-[9rem]" style={{ color }}>
              {project.title.charAt(0)}
            </span>
          </div>
        )}

        {/* colour wipe on hover */}
        <span
          aria-hidden
          className="absolute inset-0 flex items-end p-4 opacity-0 transition-opacity duration-500 ease-[var(--ease-out)] group-hover:opacity-100"
          style={{ background: "linear-gradient(to top, rgba(3,18,13,0.75) 0%, transparent 60%)" }}
        >
          <span className="glass label flex translate-y-3 items-center gap-2 rounded-full px-4 py-2 text-[var(--ink)] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0">
            Read the case <Arrow size={14} />
          </span>
        </span>

        <span className="glass label absolute left-3 top-3 rounded-full px-2.5 py-1 !text-[10px] text-[var(--ink)]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </MotionLink>

      <div className={`flex flex-1 flex-col ${compact ? "gap-2 p-4" : "gap-3 p-5 sm:p-6"}`}>
        <span className="label flex items-center gap-2 text-[var(--sub)]">
          <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
          {project.category}
        </span>
        <h3 className={`f-display-narrow leading-[1.02] text-[var(--ink)] ${compact ? "text-xl" : "text-2xl sm:text-[1.9rem]"}`}>
          <Link href={`/projects/${project.slug}`} className="link-wipe">
            {project.title}
          </Link>
        </h3>
        {!compact && <p className="line-clamp-3 text-[16px] leading-relaxed text-[var(--sub)]">{project.description}</p>}

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
          <Link
            href={`/projects/${project.slug}`}
            prefetch
            className="label inline-flex items-center gap-2 rounded-full border border-[var(--edge)] px-4 py-2 text-[var(--ink)] transition-all duration-300 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
          >
            Details <Arrow size={12} />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center gap-2 px-1 py-2 text-[var(--sub)] transition-colors hover:text-[var(--accent)]"
            >
              Live site ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-[var(--line)]">
      <div className="skeleton aspect-[16/10] w-full" />
      <div className="flex flex-col gap-3 p-6">
        <div className="skeleton h-3 w-24" />
        <div className="skeleton h-7 w-3/4" />
        <div className="skeleton h-14 w-full" />
      </div>
    </div>
  );
}

export function StaggerItem({ children, index, className }: { children: React.ReactNode; index: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
