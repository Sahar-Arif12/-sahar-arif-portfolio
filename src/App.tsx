import { Analytics } from "./components/Analytics";
import { FeaturedProject } from "./components/FeaturedProject";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { HiringStrip } from "./components/HiringStrip";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { FunnyThings } from "./components/FunnyThings";
import { Testimonials } from "./components/Testimonials";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { PortfolioBotDock } from "./components/PortfolioBotDock";
import { FloatingAvatar } from "./components/floating-avatar";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { ThemeProvider } from "./theme/ThemeProvider";

const SECTION_IDS = [
  "about",
  "gallery",
  "experience",
  "projects",
  "skills",
  "education",
  "facts-about-sahar",
  "testimonials",
  "contact",
] as const;

function AppShell() {
  const activeSection = useScrollSpy(SECTION_IDS);

  return (
    <div className="min-h-screen bg-ink-950 transition-colors duration-500 theme-alt:bg-[#100818]">
      <Analytics />
      <Navbar activeSection={activeSection} />
      <FloatingAvatar />
      <main>
        <Hero />
        <FeaturedProject />
        <About />
        <Gallery />
        <Experience />
        <Projects />
        <HiringStrip />
        <Skills />
        <Education />
        <FunnyThings />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <PortfolioBotDock />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
