import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type VisualTheme = "midnight" | "aurora";

const STORAGE_KEY = "portfolio-theme";

type ThemeContextValue = {
  theme: VisualTheme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<VisualTheme>(() => {
    if (typeof window === "undefined") return "midnight";
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "aurora" ? "aurora" : "midnight";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("theme-alt", theme === "aurora");
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "midnight" ? "aurora" : "midnight"));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
