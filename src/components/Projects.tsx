import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { useCallback, useEffect, useId, useState, type MouseEvent } from "react";
import { projects, type Project } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";
import {
  HiOutlineExternalLink,
  HiOutlineLightningBolt,
  HiOutlineTemplate,
  HiOutlineX,
} from "react-icons/hi";

function useMouseGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(124,58,237,0.22), transparent 55%)`;

  const onMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    },
    [x, y]
  );

  const onLeave = useCallback(() => {
    x.set(-200);
    y.set(-200);
  }, [x, y]);

  return { background, onMove, onLeave };
}

function ProjectModalInner({
  project,
  onClose,
  titleId,
}: {
  project: Project;
  onClose: () => void;
  titleId: string;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <>
      <button
        type="button"
        aria-label="Close project details"
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        className="relative z-10 flex max-h-[min(92vh,900px)] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/15 bg-ink-900/95 shadow-2xl shadow-black/50 sm:rounded-3xl"
        initial={{ y: 48, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-coral/5" />
        <div className="relative flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-bright">
              Case study
            </p>
            <h3 id={titleId} className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-1 text-sm text-coral-muted sm:text-base">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-accent/40 hover:bg-white/10 hover:text-white"
          >
            <HiOutlineX className="text-xl" />
          </button>
        </div>

        <div className="relative flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-wrap gap-2">
            {project.domains.map((d) => (
              <span
                key={d}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
              >
                {d}
              </span>
            ))}
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-300">{project.summary}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">{project.context}</p>

          <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-bright">
              My contribution
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{project.contribution}</p>
          </div>

          <div className="mt-10">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
              <HiOutlineTemplate className="text-base text-coral" />
              Stack & tooling
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-white/10 bg-ink-950/60 px-3 py-1.5 text-xs text-slate-200 sm:text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-8">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
              <HiOutlineLightningBolt className="text-base text-accent-bright" />
              Full-stack breakdown
            </p>
            {project.layers.map((layer, i) => (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/10 bg-ink-950/40 p-5 sm:p-6"
              >
                <h4 className="font-display text-lg font-semibold text-white">{layer.title}</h4>
                <p className="mt-2 text-sm text-slate-400">{layer.description}</p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {layer.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gradient-to-br from-accent to-coral" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Outcomes</p>
            <ul className="mt-4 space-y-3">
              {project.outcomes.map((o, i) => (
                <motion.li
                  key={o}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.35 }}
                  className="flex gap-3 text-sm text-slate-300 sm:text-base"
                >
                  <span className="font-display text-accent-bright">{(i + 1).toString().padStart(2, "0")}</span>
                  <span className="leading-relaxed">{o}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {project.links && project.links.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-8">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-accent/40 hover:bg-accent/10"
                >
                  {l.label}
                  <HiOutlineExternalLink className="text-base opacity-70" />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const glow = useMouseGlow();

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 24 } }}
      className="group relative scroll-mt-28"
      onMouseMove={glow.onMove}
      onMouseLeave={glow.onLeave}
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/40 via-transparent to-coral/30 opacity-0 blur-sm transition duration-500 group-hover:opacity-70" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 p-1 shadow-xl">
        <div className="relative overflow-hidden rounded-[0.95rem] bg-ink-900/95">
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: glow.background }}
          />
          <div className="relative p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              {project.domains.slice(0, 2).map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400"
                >
                  {d}
                </span>
              ))}
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-white sm:text-2xl">{project.name}</h3>
            <p className="mt-2 text-sm font-medium text-accent-bright/90">{project.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">{project.summary}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.slice(0, 5).map((s) => (
                <motion.span
                  key={s}
                  whileHover={{ scale: 1.04 }}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                >
                  {s}
                </motion.span>
              ))}
              {project.stack.length > 5 && (
                <span className="rounded-lg border border-dashed border-white/15 px-2.5 py-1 text-xs text-slate-500">
                  +{project.stack.length - 5} more
                </span>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpen(project)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/10 py-3 text-sm font-semibold text-accent-bright transition hover:border-accent/50 hover:bg-accent/20 sm:w-auto sm:px-8"
            >
              Full case study
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="text-lg leading-none"
              >
                →
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const modalTitleId = useId();

  return (
    <>
      <MotionSection id="projects" className="relative py-24 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-24 h-64 w-[min(90vw,720px)] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Projects"
            title="Deep dives — how I ship full stack"
            description="Each engagement blends client UX, API design, data modeling, and operational rigor. Open a case study for architecture notes, integration choices, and measurable outcomes."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onOpen={setActive} />
            ))}
          </div>
        </div>
      </MotionSection>

      <AnimatePresence mode="wait">
        {active ? (
          <motion.div
            key={active.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
            className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <ProjectModalInner
              project={active}
              onClose={() => setActive(null)}
              titleId={modalTitleId}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
