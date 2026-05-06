import { profile } from "../data/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm text-slate-500 sm:flex-row sm:px-6 sm:text-left">
        <p>
          © {year} {profile.name}. Crafted with React & Tailwind.
        </p>
        <p>Lahore, Pakistan · Full Stack Developer</p>
      </div>
    </footer>
  );
}
