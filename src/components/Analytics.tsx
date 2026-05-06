import { useEffect } from "react";

/** Loads Plausible when `VITE_PLAUSIBLE_DOMAIN` is set at build time */
export function Analytics() {
  useEffect(() => {
    const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
    if (!domain?.trim()) return;
    if (document.querySelector('script[data-portfolio-plausible="1"]')) return;

    const s = document.createElement("script");
    s.src = "https://plausible.io/js/script.js";
    s.defer = true;
    s.dataset.domain = domain.trim();
    s.dataset.portfolioPlausible = "1";
    document.head.appendChild(s);
  }, []);

  return null;
}
