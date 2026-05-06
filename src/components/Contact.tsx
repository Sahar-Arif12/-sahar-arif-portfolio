import { motion } from "framer-motion";
import { availability, profile, resumePdfDownloadName, resumePdfPath } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineDocumentDownload, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

export function Contact() {
  return (
    <MotionSection id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-accent/20 bg-gradient-to-br from-accent/10 via-ink-900/90 to-ink-950 p-10 sm:p-14 lg:p-16"
        >
          <motion.div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/25 blur-[100px]"
            animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-coral/20 blur-[80px]"
            animate={{ x: [0, 20, 0], y: [0, -12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative max-w-2xl">
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something solid together"
              description="Open to roles and collaborations where full-stack depth, mobile polish, and reliable backends matter. Reach out — I'd love to hear what you're working on."
            />

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <motion.a
                href={profile.social.email}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-ink-950 shadow-lg transition hover:bg-accent-bright"
              >
                <HiOutlineMail className="text-xl" />
                {profile.email}
              </motion.a>
              <motion.a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-accent/50 hover:bg-white/10"
              >
                <HiOutlinePhone className="text-xl text-accent-bright" />
                {profile.phone}
              </motion.a>
              <motion.a
                href={resumePdfPath}
                download={resumePdfDownloadName}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-accent/35 bg-accent/10 px-8 py-4 text-sm font-semibold text-accent-bright backdrop-blur transition hover:border-accent/55 hover:bg-accent/20"
              >
                <HiOutlineDocumentDownload className="text-xl" />
                Download résumé (PDF)
              </motion.a>
            </div>
            <p className="mt-6 text-sm font-medium text-slate-400">
              {availability.headline} · {availability.detail}
            </p>
            <p className="mt-8 text-sm text-slate-500">{profile.location}</p>
          </div>
        </motion.div>
      </div>
    </MotionSection>
  );
}
