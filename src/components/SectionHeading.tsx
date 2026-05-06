import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  eyebrowClass?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  eyebrow,
  eyebrowClass = "text-accent-bright",
  title,
  description,
  align = "left",
}: Props) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, ease }}
        className={`text-sm font-semibold uppercase tracking-widest ${eyebrowClass}`}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: 0.06, ease }}
        className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.12, ease }}
          className={`mt-4 text-slate-400 ${align === "center" ? "" : "max-w-xl"}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
