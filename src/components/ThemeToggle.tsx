import { motion } from "framer-motion";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { useTheme } from "../theme/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isAurora = theme === "aurora";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isAurora ? "Switch to midnight theme" : "Switch to aurora theme"}
      title={isAurora ? "Midnight theme" : "Aurora theme"}
      whileTap={{ scale: 0.94 }}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-slate-300 transition hover:border-accent/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 theme-alt:focus-visible:ring-offset-[#100818]"
    >
      {isAurora ? <HiOutlineMoon aria-hidden /> : <HiOutlineSun aria-hidden />}
    </motion.button>
  );
}
