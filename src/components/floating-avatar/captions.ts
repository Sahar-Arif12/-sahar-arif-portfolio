import type { AvatarMood } from "./types";

export const CAPTIONS: Record<AvatarMood, string[]> = {
  chill: [
    "deploying vibes…",
    "currently pretending to be productive",
    "loading questionable life choices…",
    "UI so clean it needs supervision",
    "certified bug creator",
  ],
  chaotic: [
    "bro clicked again 💀",
    "that click had personal energy",
    "please don’t inspect element",
    "I run on caffeine and bad decisions",
    "404 motivation not found",
  ],
  sleepy: [
    "zzz… commit tomorrow",
    "sleep mode: engaged",
    "wake me when CI is green",
    "low battery (emotional)",
  ],
  hyped: [
    "let’s GOOO",
    "momentum unlocked",
    "ship it (responsibly… maybe)",
    "vibes: immaculate",
  ],
  sassy: [
    "bold click. respect.",
    "okay main character",
    "you’re really about this page huh",
  ],
};

export const EASTER_EGG_CAPTIONS = [
  "🎉 easter egg: you clicked enough for a promotion (unpaid)",
  "achievement unlocked: Professional Clicker",
  "this portfolio runs on your chaos now",
  "secret dev mode… jk it’s still CSS",
];

export const MEME_REACTIONS = ["💀", "✨", "🔥", "🫠", "⚡", "🧃", "🐛", "📦"];

/** Shown when the mascot “stalks” the cursor / activity */
export const ACTIVITY_CHASE_LINES = [
  "I clocked that movement 👀",
  "your cursor has main-character energy",
  "peekaboo but make it engineering",
  "GPS mode: unlocked (unpaid internship)",
  "ooh activity over here… nosy era",
  "following the plot of your mouse",
  "detected: suspiciously productive hovering",
  "I'm basically your wing-mascot now",
];

export const SCROLL_CHASE_LINES = [
  "scroll lore unlocked 📜",
  "reading the patch notes IRL",
  "speedrunning the portfolio?",
  "that's a lot of vertical plot development",
  "okay narrator energy with this scrolling",
];

export function pickCaption(mood: AvatarMood): string {
  const pool = CAPTIONS[mood];
  return pool[Math.floor(Math.random() * pool.length)] ?? "…";
}
