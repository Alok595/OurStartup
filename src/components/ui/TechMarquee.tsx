import { Marquee, Spark } from "@/components/ui/motion";

const TECH = ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "PostgreSQL", "GraphQL", "AWS", "Docker", "Framer Motion", "Python"];

export default function TechMarquee() {
  const half = Math.ceil(TECH.length / 2);
  return (
    <section aria-label="Our tech stack" className="relative overflow-hidden border-t border-[var(--edge)] bg-[var(--bg)] py-12 sm:py-16">
      <p className="label mb-8 text-center text-[var(--sub)]">(04) The toolbox</p>

      <div className="relative">
        <div className="relative z-10 py-3 text-[var(--ink)]">
          <Marquee speed={40}>
            {TECH.slice(0, half).concat(TECH.slice(0, half)).map((t, i) => (
              <span key={i} className="flex items-center gap-8 pr-8">
                <span className="f-display whitespace-nowrap text-3xl transition-colors duration-500 hover:text-[var(--accent)] sm:text-5xl">{t}</span>
                <Spark size={16} color="#34D399" />
              </span>
            ))}
          </Marquee>
        </div>
        <div className="py-3 text-[var(--sub)]">
          <Marquee speed={46} reverse>
            {TECH.slice(half).concat(TECH.slice(half)).map((t, i) => (
              <span key={i} className="flex items-center gap-8 pr-8">
                <span className="f-serif whitespace-nowrap text-4xl opacity-60 transition-all duration-500 hover:text-[var(--accent)] hover:opacity-100 sm:text-6xl">
                  {t}
                </span>
                <Spark size={16} color="#6EE7B7" />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
