import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HiOutlineDocumentDownload, HiOutlineMail, HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { resumePdfDownloadName, resumePdfPath } from "../data/content";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#facts-about-sahar", label: "Facts" },
  { href: "#testimonials", label: "Words" },
  { href: "#contact", label: "Contact" },
];

type Props = {
  activeSection: string;
};

export function Navbar({ activeSection }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (href: string) => {
    const id = href.replace("#", "");
    const active = activeSection === id;
    return [
      "rounded-lg px-3 py-2 text-sm font-medium transition",
      active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white",
    ].join(" ");
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink-950/85 shadow-lg shadow-black/20 backdrop-blur-xl theme-alt:bg-[#100818]/92"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a
          href="#"
          className="font-display text-lg font-semibold tracking-tight text-white transition hover:text-accent-bright"
        >
          Sahar<span className="text-accent-bright">.</span>
        </a>

        <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={linkClass(l.href)} aria-current={activeSection === l.href.slice(1) ? "page" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <a
            href={resumePdfPath}
            download={resumePdfDownloadName}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-accent/40 hover:bg-white/10 hover:text-white"
          >
            <HiOutlineDocumentDownload className="text-lg text-accent-bright" />
            Résumé
          </a>
          <a
            href="mailto:sahararif4244@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent-bright transition hover:border-accent hover:bg-accent/20"
          >
            <HiOutlineMail className="text-lg" />
            Email
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-white"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiX className="text-2xl" /> : <HiOutlineMenuAlt3 className="text-2xl" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0 }}
          className="border-t border-white/10 bg-ink-950/95 backdrop-blur-xl theme-alt:bg-[#100818]/98 md:hidden"
        >
          <ul className="flex flex-col px-4 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-sm font-medium ${linkClass(l.href)}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href={resumePdfPath}
              download={resumePdfDownloadName}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white"
            >
              <HiOutlineDocumentDownload />
              Download résumé
            </a>
            <a
              href="mailto:sahararif4244@gmail.com"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              <HiOutlineMail />
              Email me
            </a>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
