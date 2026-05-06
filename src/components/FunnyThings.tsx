import { motion, useReducedMotion } from "framer-motion";
import { funnyThingsSection } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";

export function FunnyThings() {
  const { eyebrow, title, description, bits } = funnyThingsSection;
  const reduceMotion = useReducedMotion();

  return (
    <MotionSection id="facts-about-sahar" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent" />
      {/* Soft bubble-field backdrop */}
      <div className="pointer-events-none absolute left-[10%] top-32 h-48 w-48 rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-24 right-[8%] h-56 w-56 rounded-full bg-violet-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="relative mx-auto mt-16 flex max-w-4xl flex-col items-center gap-10 sm:gap-12">
          {bits.map((bit, i) => {
            const tailRight = i % 2 === 1;
            const drift = {
              y: [0, -(10 + (i % 3) * 2), 0],
              rotate: tailRight ? [1.2, -1.4, 1.2] : [-1.2, 1.4, -1.2],
              scale: [1, 1.02, 1],
            };
            const driftTransition = {
              duration: 4.2 + i * 0.45,
              repeat: Infinity,
              ease: "easeInOut" as const,
              delay: i * 0.28,
            };

            return (
              <motion.div
                key={bit.title}
                className={`relative w-full max-w-lg ${i % 2 === 0 ? "sm:mr-auto sm:ml-0 sm:max-w-md" : "sm:ml-auto sm:mr-0 sm:max-w-md"} ${i === 1 ? "sm:-translate-x-4" : ""} ${i === 2 ? "sm:translate-x-6" : ""}`}
                initial={false}
                animate={reduceMotion ? false : drift}
                transition={reduceMotion ? undefined : driftTransition}
              >
                <motion.article
                  initial={{ opacity: 0, scale: 0.82, y: 28 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 26,
                    delay: i * 0.08,
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          scale: 1.03,
                          rotate: tailRight ? -1 : 1,
                          transition: { type: "spring", stiffness: 400, damping: 22 },
                        }
                  }
                  className="relative rounded-[1.85rem] border border-white/18 bg-gradient-to-br from-white/[0.09] via-fuchsia-500/[0.06] to-violet-600/[0.05] px-5 py-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-7 sm:py-6"
                >
                  {/* Comic dots */}
                  <div className="absolute left-4 top-4 flex gap-1.5 opacity-40">
                    <span className="h-2 w-2 rounded-full bg-pink-300/80" />
                    <span className="h-2 w-2 rounded-full bg-violet-300/70" />
                    <span className="h-2 w-2 rounded-full bg-cyan-300/60" />
                  </div>

                  {/* Speech tail */}
                  <div
                    className={`absolute -bottom-[10px] h-5 w-5 rotate-45 border border-white/18 bg-gradient-to-br from-white/[0.08] to-violet-600/[0.06] shadow-md backdrop-blur-sm ${tailRight ? "right-10 sm:right-12" : "left-10 sm:left-12"}`}
                    aria-hidden
                  />

                  <p className="mt-5 font-display text-[10px] font-bold uppercase tracking-[0.22em] text-pink-300/95">
                    {bit.tag}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">{bit.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">{bit.body}</p>
                </motion.article>

                {/* Tiny orbit bubbles */}
                {!reduceMotion && (
                  <>
                    <motion.span
                      className="pointer-events-none absolute -left-2 top-1/2 h-3 w-3 rounded-full border border-white/20 bg-fuchsia-400/25"
                      animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0.85, 0.45] }}
                      transition={{ duration: 2.4 + i * 0.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
                      aria-hidden
                    />
                    <motion.span
                      className="pointer-events-none absolute -right-1 top-4 h-2.5 w-2.5 rounded-full border border-white/15 bg-cyan-300/30"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.35, 0.75, 0.35] }}
                      transition={{
                        duration: 2.8 + i * 0.15,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.4 + i * 0.12,
                      }}
                      aria-hidden
                    />
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
