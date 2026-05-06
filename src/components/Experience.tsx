import { motion } from "framer-motion";
import { experience } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineBriefcase } from "react-icons/hi";

export function Experience() {
  return (
    <MotionSection id="experience" className="relative py-24 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built and shipped"
          description="Backend systems, web apps, mobile clients, and the glue between them — in teams that care about quality."
        />

        <div className="relative mt-16 space-y-0">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent sm:left-3" />

          <ul className="space-y-12">
            {experience.map((job, index) => (
              <motion.li
                key={job.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-10 sm:pl-14"
              >
                <motion.span
                  className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-ink-950 sm:left-1"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.1 + index * 0.06 }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
                </motion.span>

                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="rounded-2xl border border-white/10 bg-ink-900/40 p-6 backdrop-blur-sm transition-colors hover:border-accent/30 hover:bg-ink-800/50 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <motion.div
                        className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-bright sm:flex"
                        whileHover={{ rotate: [0, -6, 6, 0], transition: { duration: 0.5 } }}
                      >
                        <HiOutlineBriefcase className="text-2xl" />
                      </motion.div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white">{job.role}</h3>
                        <p className="mt-1 text-accent-bright">{job.company}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-400">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-6 space-y-3 text-slate-400">
                    {job.highlights.map((h, hi) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: 0.04 * hi + index * 0.02 }}
                        className="flex gap-3 text-sm leading-relaxed sm:text-base"
                      >
                        <motion.span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral/80"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.05 * hi }}
                        />
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </MotionSection>
  );
}
