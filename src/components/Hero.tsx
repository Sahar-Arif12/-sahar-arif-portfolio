import { motion } from "framer-motion";
import { HiOutlineDocumentDownload, HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { availability, heroTechPills, profile, resumePdfDownloadName, resumePdfPath } from "../data/content";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const marqueeItems = [...heroTechPills, ...heroTechPills];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-24 pb-16 sm:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid-size opacity-40" />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-accent/20 blur-[100px]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-coral/15 blur-[90px]"
        animate={{ scale: [1, 1.12, 1], x: [0, -16, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 h-48 w-48 -translate-x-1/2 rounded-full bg-accent-dim/25 blur-[70px]"
        animate={{ y: [0, 24, 0], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex-1 space-y-8"
        >
          <motion.div variants={item} className="inline-flex items-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-coral" />
            <span className="text-sm font-medium uppercase tracking-widest text-accent-bright/90">
              {profile.title}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p variants={item} className="max-w-xl text-lg leading-relaxed text-slate-400">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-2">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent-bright">
              {availability.headline}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">
              {availability.detail}
            </span>
          </motion.div>

          <motion.div
            variants={item}
            className="relative -mx-1 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/40 py-3.5 backdrop-blur-sm"
          >
            <div className="animate-marquee flex w-max gap-3 pl-3">
              {marqueeItems.map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-ink-950 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-ink-950 to-transparent" />
          </motion.div>

          <motion.div
            variants={item}
            className="flex flex-wrap gap-3 text-sm text-slate-400"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
              <HiOutlineLocationMarker className="text-coral" />
              {profile.location}
            </span>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur transition hover:border-accent/40 hover:text-white"
            >
              <HiOutlinePhone className="text-accent-bright" />
              {profile.phone}
            </a>
            <a
              href={profile.social.email}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur transition hover:border-accent/40 hover:text-white"
            >
              <HiOutlineMail className="text-accent-bright" />
              {profile.email}
            </a>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-accent to-accent-dim px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:shadow-accent/35"
            >
              Get in touch
            </motion.a>
            <motion.a
              href={resumePdfPath}
              download={resumePdfDownloadName}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-accent/50 hover:bg-white/10"
            >
              <HiOutlineDocumentDownload className="text-lg text-accent-bright" />
              Résumé PDF
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-accent/50 hover:bg-white/10"
            >
              View work
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-1 justify-center lg:justify-end"
        >
          <div className="relative aspect-square w-full max-w-md animate-float">
            <motion.div
              className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-accent/50 via-coral/20 to-transparent opacity-60 blur-md"
              animate={{ opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-gradient-to-br from-ink-800/90 to-ink-900/90 p-1 shadow-2xl backdrop-blur-sm">
              <div className="flex h-full flex-col justify-between rounded-[1.85rem] bg-ink-900/80 p-8 sm:p-10">
                <div>
                  <p className="font-display text-xs font-medium uppercase tracking-widest text-slate-500">
                    Focus areas
                  </p>
                  <ul className="mt-6 space-y-3 font-medium text-slate-200">
                    {["Full-stack delivery", "Mobile & web UX", "APIs & integrations", "Quality at scale"].map(
                      (t, i) => (
                        <motion.li
                          key={t}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.45 + i * 0.08, type: "spring", stiffness: 300, damping: 22 }}
                          className="flex items-center gap-3"
                        >
                          <motion.span
                            className="flex h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-accent to-coral"
                            animate={{ scale: [1, 1.25, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                          />
                          {t}
                        </motion.li>
                      )
                    )}
                  </ul>
                </div>
                <motion.div
                  className="rounded-2xl border border-accent/20 bg-accent/5 p-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                >
                  <p className="text-sm leading-relaxed text-slate-400">
                    Result-oriented full-stack engineer shipping production systems across{" "}
                    <span className="font-medium text-accent-bright">Flutter</span>,{" "}
                    <span className="font-medium text-coral-muted">React</span>,{" "}
                    <span className="font-medium text-white">Python</span> (FastAPI / Django / Flask), and{" "}
                    <span className="font-medium text-slate-200">Spring Boot</span> when the product calls for it.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-accent-bright"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
