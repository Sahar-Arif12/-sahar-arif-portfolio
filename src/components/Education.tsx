import { motion } from "framer-motion";
import { education } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineAcademicCap } from "react-icons/hi";

export function Education() {
  return (
    <MotionSection id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="Strong CS fundamentals plus disciplined engineering coursework — the base I build on in production."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {education.map((e, i) => (
            <motion.div
              key={e.school}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 26 } }}
              className="flex gap-5 rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800/60 to-ink-900/80 p-6 shadow-md transition-shadow hover:border-accent/25 hover:shadow-lg hover:shadow-accent/5 sm:p-8"
            >
              <motion.div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent-bright"
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.05 }}
                transition={{ duration: 0.45 }}
              >
                <HiOutlineAcademicCap className="text-3xl" />
              </motion.div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{e.school}</h3>
                <p className="mt-1 text-accent-bright/90">{e.degree}</p>
                <p className="mt-2 text-sm text-slate-500">{e.period}</p>
                {e.detail && <p className="mt-2 text-sm font-medium text-coral-muted">{e.detail}</p>}
                {e.courses && (
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    <span className="font-medium text-slate-300">Relevant coursework: </span>
                    {e.courses}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
