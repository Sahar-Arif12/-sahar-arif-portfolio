import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlineLightningBolt } from "react-icons/hi";
import { featuredProjectId, projects } from "../data/content";

export function FeaturedProject() {
  const project = projects.find((p) => p.id === featuredProjectId);
  if (!project) return null;

  return (
    <section className="relative border-y border-white/5 bg-gradient-to-b from-ink-950/80 via-ink-900/40 to-ink-950/80 py-14 theme-alt:from-[#100818]/90 theme-alt:via-[#120818]/50 theme-alt:to-[#100818]/90 sm:py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-12 sm:px-6">
        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent-bright">
            <HiOutlineLightningBolt className="text-xl" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-pink-300/90">Featured build</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">{project.name}</h2>
            <p className="mt-2 max-w-xl text-sm font-medium text-accent-bright/95 sm:text-base">{project.tagline}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">{project.summary}</p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:items-end">
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {project.stack.slice(0, 4).map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
              >
                {s}
              </span>
            ))}
          </div>
          <motion.a
            href={`#project-${project.id}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-dim px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:shadow-accent/35"
          >
            Open case study
            <HiOutlineArrowRight aria-hidden />
          </motion.a>
          <a href="#projects" className="text-xs font-medium text-slate-500 underline-offset-2 hover:text-slate-300 hover:underline">
            Browse all projects
          </a>
        </div>
      </div>
    </section>
  );
}
