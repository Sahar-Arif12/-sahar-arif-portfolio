import { motion } from "framer-motion";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";

const cards = [
  { n: "3+", label: "Core stacks", sub: "Flutter · React · FastAPI / Spring" },
  { n: "Prod", label: "Mindset", sub: "APIs, CI/CD, cloud-native patterns" },
  { n: "Agile", label: "Delivery", sub: "Cross-functional, iterative shipping" },
  { n: "Mentor", label: "Community", sub: "GDSC leadership & peer learning" },
];

const bullets = [
  "Own features across the stack — from schema and services to pixels and gestures.",
  "Prefer explicit contracts, observability, and tests where they buy the most confidence.",
  "Translate product ambiguity into incremental milestones the whole team can track.",
];

export function About() {
  return (
    <MotionSection id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About"
              title="Engineering with clarity and care"
              description="I design responsive interfaces and data-driven workflows that stay maintainable as products grow. My work spans evaluation pipelines, API design, and cross-platform clients — always with an eye on performance and clean architecture."
            />
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 text-lg leading-relaxed text-slate-400"
            >
              I thrive in production environments where collaboration, rigorous validation, and thoughtful
              integration of complex systems turn ideas into reliable software.
            </motion.p>
            <ul className="mt-8 space-y-3">
              {bullets.map((line, i) => (
                <motion.li
                  key={line}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.4, delay: 0.12 + i * 0.07 }}
                  className="flex gap-3 text-sm text-slate-400 sm:text-base"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-accent to-coral" />
                  {line}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20, rotateX: -6 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -6,
                  rotateX: 2,
                  transition: { type: "spring", stiffness: 400, damping: 22 },
                }}
                style={{ transformPerspective: 900 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800/80 to-ink-900/60 p-6 shadow-lg backdrop-blur-sm transition-shadow hover:shadow-xl hover:shadow-accent/10"
              >
                <motion.p
                  className="font-display text-3xl font-bold text-gradient"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.06, type: "spring", stiffness: 200 }}
                >
                  {card.n}
                </motion.p>
                <p className="mt-2 font-semibold text-white">{card.label}</p>
                <p className="mt-1 text-sm text-slate-500">{card.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
