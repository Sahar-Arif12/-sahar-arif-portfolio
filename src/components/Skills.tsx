import { motion } from "framer-motion";
import { skillGroups } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <MotionSection id="skills" className="relative py-24 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-coral/30 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          eyebrowClass="text-coral-muted"
          title="Tools I use to ship end-to-end"
          description="Languages, frameworks, data stores, cloud, and the architectural patterns that keep systems coherent at scale."
        />

        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24, rotateX: -4 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 24 } }}
              style={{ transformPerspective: 800 }}
              className="mb-6 break-inside-avoid rounded-2xl border border-white/10 bg-ink-900/50 p-6 shadow-md backdrop-blur-sm transition-shadow hover:border-accent/25 hover:shadow-lg hover:shadow-accent/5"
            >
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-bright">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill, si) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.03 * si + gi * 0.02, type: "spring", stiffness: 350, damping: 22 }}
                  >
                    <motion.span
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-block cursor-default rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-accent/40 hover:bg-accent/10 hover:text-white sm:text-sm"
                    >
                      {skill}
                    </motion.span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
