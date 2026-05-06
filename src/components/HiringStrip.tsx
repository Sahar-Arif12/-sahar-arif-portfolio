import { motion } from "framer-motion";
import { HiOutlineMail } from "react-icons/hi";
import { availability, profile } from "../data/content";

export function HiringStrip() {
  return (
    <section className="relative border-y border-accent/20 bg-gradient-to-r from-accent/15 via-fuchsia-600/10 to-coral/10 py-10 theme-alt:from-fuchsia-950/40 theme-alt:via-[#1a0f24]/80 theme-alt:to-violet-950/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl space-y-2"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-pink-200/90">Hiring funnel — human edition</p>
          <p className="font-display text-xl font-bold text-white sm:text-2xl">{availability.headline}</p>
          <p className="text-sm text-slate-300 sm:text-base">{availability.detail}</p>
        </motion.div>

        <motion.a
          href={profile.social.email}
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.06 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-ink-950 shadow-lg transition hover:bg-accent-bright"
        >
          <HiOutlineMail className="text-xl" />
          Email for roles
        </motion.a>
      </div>
    </section>
  );
}
