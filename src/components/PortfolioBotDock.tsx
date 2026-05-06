import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { answerPortfolioQuestion } from "./floating-avatar/portfolioBotBrain";
import { dispatchAvatarSound } from "./floating-avatar/sound";

type Msg = { id: string; role: "user" | "assistant"; text: string };

const BOT_TAGLINE = "Ask me anything about this portfolio 🤖";
const HINT_KEY = "portfolio-bot-hint-dismissed";

export function PortfolioBotDock() {
  const panelId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [hintVisible, setHintVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(HINT_KEY) !== "1";
    } catch {
      return true;
    }
  });

  const dismissHint = useCallback(() => {
    try {
      localStorage.setItem(HINT_KEY, "1");
    } catch {
      /* ignore */
    }
    setHintVisible(false);
  }, []);

  useEffect(() => {
    if (open) {
      dismissHint();
      inputRef.current?.focus();
      dispatchAvatarSound("boop");
    }
  }, [open, dismissHint]);

  useEffect(() => {
    const onSlash = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t instanceof HTMLElement) {
        if (t.closest("[data-portfolio-bot]")) return;
        if (t.closest('input, textarea, select, [contenteditable="true"]')) return;
      }
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onSlash);
    return () => window.removeEventListener("keydown", onSlash);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(() => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    const idUser = `u-${Date.now()}`;
    const { reply } = answerPortfolioQuestion(text);
    const idBot = `b-${Date.now()}`;
    setMessages((m) => [...m.slice(-24), { id: idUser, role: "user", text }, { id: idBot, role: "assistant", text: reply }]);
    dispatchAvatarSound("pop");
  }, [input]);

  return (
    <div
      className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[55] flex flex-col items-end gap-3 sm:bottom-8 sm:right-8"
      data-portfolio-bot
    >
      <div className="pointer-events-auto flex max-w-[200px] flex-col items-end gap-2 sm:max-w-none">
        {hintVisible && !open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-white/15 bg-ink-900/92 px-3 py-2 text-right shadow-lg backdrop-blur-md sm:mr-1"
          >
            <p className="font-display text-[11px] font-semibold leading-snug text-white">
              Press <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] text-pink-200">/</kbd>{" "}
              to chat
            </p>
            <button type="button" onClick={dismissHint} className="mt-1 text-[10px] text-slate-500 underline hover:text-slate-300">
              Got it
            </button>
          </motion.div>
        )}
        <AnimatePresence>
          {open && (
            <motion.div
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label={BOT_TAGLINE}
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              className="w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/15 bg-ink-900/85 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-fuchsia-500/20 via-violet-600/15 to-cyan-500/10 px-3 py-3 sm:px-4">
                <p className="font-display text-[13px] font-semibold leading-snug text-white sm:text-sm">
                  {BOT_TAGLINE}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  Close
                </button>
              </div>

              <div
                ref={listRef}
                className="max-h-[min(280px,46vh)] space-y-3 overflow-y-auto px-3 py-3 [scrollbar-width:thin]"
                aria-live="polite"
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl px-3 py-2 text-xs leading-relaxed sm:text-[13px] ${
                      m.role === "user"
                        ? "ml-6 bg-gradient-to-br from-fuchsia-600/35 to-violet-600/25 text-white"
                        : "mr-5 border border-white/10 bg-white/5 text-slate-200"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{m.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 border-t border-white/10 p-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Type your question…"
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-ink-950/60 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-pink-400/40 focus:outline-none sm:text-sm"
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={send}
                  className="shrink-0 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-fuchsia-500/20 hover:opacity-95"
                >
                  Send
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          aria-label={open ? "Close" : BOT_TAGLINE}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-fuchsia-500 via-violet-600 to-cyan-400 text-2xl shadow-[0_8px_32px_rgba(168,85,247,0.45)] backdrop-blur-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          animate={open || reduceMotion ? {} : { scale: [1, 1.05, 1] }}
          transition={open || reduceMotion ? {} : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span aria-hidden>{open ? "✕" : "💬"}</span>
        </motion.button>
      </div>
    </div>
  );
}
