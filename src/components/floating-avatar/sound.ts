import type { SoundId } from "./types";

/**
 * Hook for optional SFX — dispatch a custom event so you can wire Web Audio later
 * without bundling sound files now.
 */
export function dispatchAvatarSound(id: SoundId) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("portfolio-avatar-sound", { detail: { id } }));
}

export function useAvatarSound() {
  return { play: dispatchAvatarSound };
}
