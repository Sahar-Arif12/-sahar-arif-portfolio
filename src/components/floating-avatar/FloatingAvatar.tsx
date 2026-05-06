import {
  AnimatePresence,
  animate,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { AvatarSprite } from "./AvatarSprite";
import {
  ACTIVITY_CHASE_LINES,
  EASTER_EGG_CAPTIONS,
  MEME_REACTIONS,
  SCROLL_CHASE_LINES,
  pickCaption,
} from "./captions";
import { dispatchAvatarSound } from "./sound";
import type { AvatarMood } from "./types";

const AVATAR = 88;
const SLEEP_MS = 45_000;
const CHAOTIC_WINDOW_MS = 900;
const CHAOTIC_THRESHOLD = 5;
const EGG_EVERY = 25;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function isInteractiveTarget(el: EventTarget | null) {
  if (!(el instanceof Element)) return false;
  return !!el.closest(
    'a, button, input, textarea, select, option, label, [role="button"], [role="link"], [role="menuitem"], [role="tab"], [contenteditable="true"], [data-no-avatar], [data-portfolio-bot]'
  );
}

function resolveMood(args: {
  sleeping: boolean;
  chaoticUntil: number;
  hypedUntil: number;
  now: number;
}): AvatarMood {
  if (args.sleeping) return "sleepy";
  if (args.now < args.chaoticUntil) return "chaotic";
  if (args.now < args.hypedUntil) return "hyped";
  return "chill";
}

type Particle = { id: number; x: number; y: number; hue: number };

export function FloatingAvatar() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const shellRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [canDrag, setCanDrag] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [sleeping, setSleeping] = useState(false);
  const [caption, setCaption] = useState<string | null>(null);
  const [reactionEmoji, setReactionEmoji] = useState<string | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [chaoticUntil, setChaoticUntil] = useState(0);
  const [hypedUntil, setHypedUntil] = useState(0);
  /** Ticks so mood can decay without interaction */
  const [tick, setTick] = useState(0);

  const clickTimesRef = useRef<number[]>([]);
  const lastActivityRef = useRef(Date.now());
  const lastMouseRef = useRef({ x: 0, y: 0, t: 0 });
  const lastChaseAtRef = useRef(0);
  const isDraggingRef = useRef(false);
  const sleepingRef = useRef(false);
  const totalClicksRef = useRef(0);
  const particleId = useRef(0);

  const bodyControls = useAnimationControls();
  const reduceMotion = useReducedMotion();

  const mood: AvatarMood = useMemo(
    () => resolveMood({ sleeping, chaoticUntil, hypedUntil, now: Date.now() }),
    [sleeping, chaoticUntil, hypedUntil, tick]
  );

  const bumpActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
    setSleeping(false);
  }, []);

  useEffect(() => {
    sleepingRef.current = sleeping;
  }, [sleeping]);

  const showBubble = useCallback((text: string) => {
    setCaption(text);
    window.setTimeout(() => setCaption(null), 2800);
  }, []);

  const spawnParticles = useCallback((px: number, py: number, count = 8) => {
    const next: Particle[] = [];
    for (let i = 0; i < count; i++) {
      next.push({
        id: particleId.current++,
        x: px + (Math.random() - 0.5) * 40,
        y: py + (Math.random() - 0.5) * 40,
        hue: Math.floor(Math.random() * 360),
      });
    }
    setParticles((p) => [...p, ...next].slice(-40));
    window.setTimeout(() => {
      setParticles((p) => p.filter((x) => !next.find((n) => n.id === x.id)));
    }, 700);
  }, []);

  const moveTo = useCallback(
    (clientX: number, clientY: number) => {
      if (typeof window === "undefined") return;
      const pad = 8;
      const nx = clamp(clientX - AVATAR / 2, pad, window.innerWidth - AVATAR - pad);
      const ny = clamp(clientY - AVATAR / 2, pad, window.innerHeight - AVATAR - pad);

      const ox = x.get();
      const oy = y.get();
      spawnParticles(ox + AVATAR / 2, oy + AVATAR / 2, 6);

      const spring = { type: "spring" as const, stiffness: 380, damping: 28, mass: 0.85 };
      void animate(x, nx, spring);
      void animate(y, ny, spring);
      dispatchAvatarSound("whoosh");
    },
    [x, y, spawnParticles]
  );

  const funnyHopToward = useCallback(
    (cx: number, cy: number, kind: "idle" | "zoomies" | "scroll") => {
      if (typeof window === "undefined") return;
      if (reduceMotion) return;
      if (isDraggingRef.current) return;
      if (sleepingRef.current && kind !== "zoomies") return;

      const ae = document.activeElement;
      if (ae instanceof Element && ae.closest("[data-portfolio-bot]")) return;

      const now = Date.now();
      const minGap = kind === "zoomies" ? 1400 : kind === "scroll" ? 3400 : 2800;
      if (now - lastChaseAtRef.current < minGap) return;

      const ax = x.get() + AVATAR / 2;
      const ay = y.get() + AVATAR / 2;
      const dist = Math.hypot(cx - ax, cy - ay);
      const minDist = kind === "zoomies" ? 44 : 68;
      if (dist < minDist) return;

      lastChaseAtRef.current = now;
      bumpActivity();

      const pad = 8;
      const jitter = () => (Math.random() - 0.5) * 56;
      const pull = kind === "scroll" ? 0.38 : kind === "zoomies" ? 0.58 : 0.44;
      const ox = x.get();
      const oy = y.get();
      const nxGoal = cx - AVATAR / 2 + jitter() * 0.35;
      const nyGoal = cy - AVATAR / 2 + jitter() * 0.35;
      const nx = clamp(ox + (nxGoal - ox) * pull, pad, window.innerWidth - AVATAR - pad);
      const ny = clamp(oy + (nyGoal - oy) * pull, pad, window.innerHeight - AVATAR - pad);

      spawnParticles(ax, ay, kind === "zoomies" ? 6 : 4);
      const spring = {
        type: "spring" as const,
        stiffness: kind === "zoomies" ? 440 : 300,
        damping: kind === "zoomies" ? 24 : 27,
        mass: 0.9,
      };
      void animate(x, nx, spring);
      void animate(y, ny, spring);

      const lines = kind === "scroll" ? SCROLL_CHASE_LINES : ACTIVITY_CHASE_LINES;
      showBubble(lines[Math.floor(Math.random() * lines.length)]!);

      void bodyControls.start({
        y: [0, -26, -8, 0],
        x: [0, (Math.random() - 0.5) * 22, 0],
        rotate: [0, 14 * (Math.random() > 0.5 ? 1 : -1), -10, 0],
        scaleX: [1, 1.07, 0.93, 1],
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      });
      dispatchAvatarSound(kind === "zoomies" ? "pop" : "whoosh");
    },
    [x, y, spawnParticles, bodyControls, showBubble, bumpActivity, reduceMotion]
  );

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(min-width: 768px)");
    const syncMq = () => setCanDrag(mq.matches);
    syncMq();
    mq.addEventListener("change", syncMq);

    const pad = 8;
    x.set(clamp(window.innerWidth - AVATAR - 24, pad, window.innerWidth - AVATAR - pad));
    y.set(clamp(window.innerHeight - AVATAR - 100, pad, window.innerHeight - AVATAR - pad));

    return () => mq.removeEventListener("change", syncMq);
  }, [x, y]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
      const idle = Date.now() - lastActivityRef.current;
      if (idle > SLEEP_MS) setSleeping(true);
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  const prevSleep = useRef(false);
  useEffect(() => {
    if (sleeping && !prevSleep.current) dispatchAvatarSound("yawn");
    prevSleep.current = sleeping;
  }, [sleeping]);

  useEffect(() => {
    let debounceTimer: ReturnType<typeof window.setTimeout> | undefined;

    const onMove = (e: MouseEvent) => {
      const t = Date.now();
      const lx = lastMouseRef.current.x;
      const ly = lastMouseRef.current.y;
      const dt = Math.max(1, t - lastMouseRef.current.t);
      const dist = Math.hypot(e.clientX - lx, e.clientY - ly);
      lastMouseRef.current = { x: e.clientX, y: e.clientY, t };

      if (dist / dt > 1.2 && dist > 55) {
        setHypedUntil(t + 2200);
        bumpActivity();
        if (t - lastChaseAtRef.current > 1600 && Math.random() < 0.42) {
          funnyHopToward(e.clientX, e.clientY, "zoomies");
        }
      }

      if (debounceTimer !== undefined) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        funnyHopToward(e.clientX, e.clientY, "idle");
      }, 420);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      if (debounceTimer !== undefined) window.clearTimeout(debounceTimer);
      window.removeEventListener("mousemove", onMove);
    };
  }, [bumpActivity, funnyHopToward]);

  useEffect(() => {
    let scrollTimer: ReturnType<typeof window.setTimeout> | undefined;
    const onScroll = () => {
      bumpActivity();
      if (scrollTimer !== undefined) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const cx = window.innerWidth * (0.32 + Math.random() * 0.36);
        const cy = window.innerHeight * (0.22 + Math.random() * 0.38);
        funnyHopToward(cx, cy, "scroll");
      }, 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (scrollTimer !== undefined) window.clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [bumpActivity, funnyHopToward]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (isInteractiveTarget(t)) return;
      if (t.closest("[data-floating-avatar]")) return;

      bumpActivity();
      totalClicksRef.current += 1;

      const time = Date.now();
      clickTimesRef.current = [...clickTimesRef.current.filter((x) => time - x < CHAOTIC_WINDOW_MS), time];
      let justChaotic = false;
      if (clickTimesRef.current.length >= CHAOTIC_THRESHOLD) {
        setChaoticUntil(time + 3200);
        clickTimesRef.current = [];
        justChaotic = true;
      }

      moveTo(e.clientX, e.clientY);

      const m: AvatarMood = justChaotic
        ? "chaotic"
        : resolveMood({ sleeping: false, chaoticUntil, hypedUntil, now: time });
      if (totalClicksRef.current > 0 && totalClicksRef.current % EGG_EVERY === 0) {
        showBubble(EASTER_EGG_CAPTIONS[Math.floor(Math.random() * EASTER_EGG_CAPTIONS.length)]!);
      } else if (Math.random() < 0.45) {
        showBubble(pickCaption(m));
      }

      void bodyControls.start({
        scale: [1, 1.12, 0.95, 1],
        rotate: [0, -10, 8, 0],
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      });
      dispatchAvatarSound("boop");
    };

    document.addEventListener("pointerdown", onPointerDown, { capture: true });
    return () => document.removeEventListener("pointerdown", onPointerDown, { capture: true });
  }, [bumpActivity, bodyControls, chaoticUntil, hypedUntil, moveTo, showBubble]);

  const onAvatarPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      e.stopPropagation();
      bumpActivity();
      totalClicksRef.current += 1;
      dispatchAvatarSound("pop");

      const emoji = MEME_REACTIONS[Math.floor(Math.random() * MEME_REACTIONS.length)] ?? "✨";
      setReactionEmoji(emoji);
      window.setTimeout(() => setReactionEmoji(null), 900);

      void bodyControls.start({
        y: [0, -18, 0],
        rotate: [0, 18, -14, 0],
        scaleX: [1, 1.08, 0.92, 1],
        transition: { duration: 0.55, ease: [0.34, 1.56, 0.64, 1] },
      });

      if (totalClicksRef.current % 7 === 0) {
        showBubble("bro clicked again 💀");
      } else if (Math.random() < 0.5) {
        showBubble(pickCaption("sassy"));
      }
    },
    [bodyControls, bumpActivity, showBubble]
  );

  if (!mounted) return null;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-40">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="pointer-events-none absolute h-2 w-2 rounded-full"
              style={{
                left: p.x,
                top: p.y,
                background: `hsla(${p.hue}, 90%, 65%, 0.9)`,
                boxShadow: `0 0 12px hsla(${p.hue}, 90%, 60%, 0.8)`,
              }}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 0.2, y: 24 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            />
          ))}
        </AnimatePresence>
      </div>

      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-40 flex flex-col items-center gap-2"
      >
        <div className="pointer-events-auto flex flex-col items-center gap-2">
          <motion.div
            ref={shellRef}
            data-floating-avatar
            className="cursor-grab touch-none active:cursor-grabbing"
            style={{ width: AVATAR, height: AVATAR }}
            drag={canDrag}
            dragMomentum={false}
            dragElastic={0.15}
            onDragStart={() => {
              isDraggingRef.current = true;
              setIsDragging(true);
              bumpActivity();
              dispatchAvatarSound("whoosh");
            }}
            onDragEnd={() => {
              isDraggingRef.current = false;
              setIsDragging(false);
              bumpActivity();
            }}
            onHoverStart={() => {
              setIsHovered(true);
              bumpActivity();
              if (Math.random() < 0.35) {
                setReactionEmoji(MEME_REACTIONS[Math.floor(Math.random() * MEME_REACTIONS.length)] ?? "✨");
                window.setTimeout(() => setReactionEmoji(null), 700);
              }
            }}
            onHoverEnd={() => setIsHovered(false)}
            onPointerDown={onAvatarPointerDown}
            whileTap={{ cursor: "grabbing" }}
          >
            <motion.div animate={bodyControls} className="relative">
              <AnimatePresence>
                {caption && (
                  <motion.div
                    className="pointer-events-none absolute -top-2 left-1/2 z-20 w-[min(260px,calc(100vw-48px))] -translate-x-1/2 -translate-y-full rounded-2xl border border-white/15 bg-white/12 px-3 py-2 text-center shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
                    initial={{ opacity: 0, y: 10, scale: 0.92, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 6, scale: 0.95, filter: "blur(2px)" }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  >
                    <p className="font-display text-[11px] font-semibold leading-snug text-white sm:text-xs">
                      {caption}
                    </p>
                    <div className="mx-auto mt-1 h-2 w-2 rotate-45 border-b border-r border-white/15 bg-white/12" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative">
                <motion.div
                  animate={{
                    y: sleeping ? [0, -3, 0] : [0, -6, 0],
                    rotate: sleeping ? [0, -1.5, 1.5, 0] : [0, -3, 2, 0],
                  }}
                  transition={{
                    duration: sleeping ? 4.5 : 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <AvatarSprite
                    mood={mood}
                    sleeping={sleeping}
                    isHovered={isHovered}
                    isDragging={isDragging}
                    reactionEmoji={reactionEmoji}
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
