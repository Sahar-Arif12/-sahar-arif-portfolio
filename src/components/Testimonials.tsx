import { motion } from "framer-motion";
import { testimonials } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineChatAlt2 } from "react-icons/hi";

export function Testimonials() {
  return (
    <MotionSection id="testimonials" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-1/4 h-px bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Trust signals"
          title="Words from collaborators"
          description="Signals from people I've built with — tune names and quotes anytime in content.ts."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={`${t.name}-${i}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800/70 to-ink-900/90 p-6 shadow-lg backdrop-blur-sm"
            >
              <HiOutlineChatAlt2 className="text-2xl text-fuchsia-400/70" aria-hidden />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300 sm:text-[15px]">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6 border-t border-white/10 pt-4">
                <cite className="not-italic font-display text-sm font-semibold text-white">{t.name}</cite>
                <p className="mt-1 text-xs text-slate-500">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
