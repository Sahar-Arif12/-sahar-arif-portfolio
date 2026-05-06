import { AnimatePresence, motion } from "framer-motion";
import type { AvatarMood } from "./types";

type Props = {
  mood: AvatarMood;
  sleeping: boolean;
  isHovered: boolean;
  isDragging: boolean;
  reactionEmoji: string | null;
};

export function AvatarSprite({ mood, sleeping, isHovered, isDragging, reactionEmoji }: Props) {
  const moodHue =
    mood === "chaotic"
      ? "from-fuchsia-500 via-violet-500 to-cyan-400"
      : mood === "sleepy"
        ? "from-slate-500 via-indigo-600 to-violet-700"
        : mood === "hyped"
          ? "from-amber-400 via-orange-500 to-pink-500"
          : mood === "sassy"
            ? "from-pink-500 via-rose-500 to-orange-400"
            : "from-cyan-400 via-violet-500 to-fuchsia-500";

  return (
    <div className="relative flex h-[88px] w-[88px] items-center justify-center">
      {/* neon halo */}
      <motion.div
        aria-hidden
        className={`absolute inset-[-10px] rounded-full bg-gradient-to-br ${moodHue} opacity-55 blur-xl`}
        animate={{
          opacity: sleeping ? 0.25 : isHovered ? 0.75 : 0.45,
          scale: sleeping ? 0.92 : isHovered ? 1.08 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
      />

      {/* glass body */}
      <motion.div
        className="relative flex h-[76px] w-[76px] items-center justify-center rounded-[1.65rem] border border-white/20 bg-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset,0_12px_40px_rgba(124,58,237,0.35)] backdrop-blur-md"
        animate={
          sleeping
            ? { scale: [1, 1.02, 1], rotate: [-1, 1, -1] }
            : {
                scale: [1, 1.03, 1],
                rotate: [-2, 2, -2],
              }
        }
        transition={
          sleeping
            ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <div
          className={`absolute inset-0 rounded-[1.5rem] bg-gradient-to-br ${moodHue} opacity-35`}
        />

        {/* face */}
        <div className="relative z-[1] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {reactionEmoji && (
              <motion.span
                key={reactionEmoji}
                className="absolute -top-7 text-lg"
                initial={{ opacity: 0, y: 6, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
              >
                {reactionEmoji}
              </motion.span>
            )}
          </AnimatePresence>

          {/* eyes */}
          <div className="flex gap-4">
            {sleeping ? (
              <>
                <motion.span
                  className="h-0.5 w-4 rounded-full bg-ink-950/80"
                  animate={{ scaleX: [1, 0.85, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.span
                  className="h-0.5 w-4 rounded-full bg-ink-950/80"
                  animate={{ scaleX: [1, 0.85, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.1 }}
                />
              </>
            ) : (
              <>
                <motion.span
                  className="block h-3 w-3 rounded-full bg-ink-950/85 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
                  animate={{ scaleY: [1, 0.12, 1] }}
                  transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
                />
                <motion.span
                  className="block h-3 w-3 rounded-full bg-ink-950/85 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
                  animate={{ scaleY: [1, 0.12, 1] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 1.2,
                    delay: 0.05,
                    ease: "easeInOut",
                  }}
                />
              </>
            )}
          </div>

          {/* mouth */}
          {!sleeping && (
            <motion.svg width="36" height="14" viewBox="0 0 36 14" className="mt-1">
              <motion.path
                d="M6 6c6 6 18 6 24 0"
                stroke="rgba(10,11,20,0.75)"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                animate={{
                  d:
                    mood === "chaotic"
                      ? "M4 4c8 10 20 10 28 0"
                      : mood === "sassy"
                        ? "M8 8c6-4 14-4 20 0"
                        : "M6 6c6 6 18 6 24 0",
                }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              />
            </motion.svg>
          )}

          {sleeping && (
            <motion.p
              className="mt-1 font-display text-[10px] font-bold tracking-widest text-white/70"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              zzz
            </motion.p>
          )}
        </div>

        {isDragging && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[1.5rem] border-2 border-dashed border-cyan-300/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}
      </motion.div>
    </div>
  );
}
