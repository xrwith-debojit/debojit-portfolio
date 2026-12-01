import { createContext, useContext, useEffect, useState } from "react";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experiences from "./sections/Experiences";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";
import Projects from "./sections/Projects";
import Testimonial from "./sections/Testimonial";
import LoadingScreen from "./components/LoadingScreen";
import { Particles } from "./components/Particles";
import { motion, useScroll, useTransform } from "motion/react";

/* One star field fixed behind the whole page. Hidden on the home (hero) section and
   faded in as the visitor scrolls past it, so the hero artwork stays clean. */
const StarField = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, (y) => {
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    return Math.min(1, Math.max(0, (y - vh * 0.45) / (vh * 0.5)));
  });
  return (
    <motion.div className="fixed inset-0 -z-10 pointer-events-none" style={{ opacity }} aria-hidden="true">
      <Particles className="absolute inset-0" quantity={160} ease={80} color="#ffffff" refresh />
    </motion.div>
  );
};

const HiddenProjectsContext = createContext();

export const useHiddenProjects = () => {
  const context = useContext(HiddenProjectsContext);
  if (!context) {
    throw new Error("useHiddenProjects must be used within HiddenProjectsProvider");
  }
  return context;
};

const HiddenProjectsProvider = ({ children }) => {
  const [showHidden, setShowHidden] = useState(false);

  return (
    <HiddenProjectsContext.Provider value={{ showHidden, setShowHidden }}>
      {children}
    </HiddenProjectsContext.Provider>
  );
};

// True once the loading screen starts lifting; the hero intro waits for it.
const IntroContext = createContext(true);
export const useIntroReady = () => useContext(IntroContext);

const App = () => {
  const [introReady, setIntroReady] = useState(false);

  // While the loading screen is up, keep the page from scrolling underneath it.
  useEffect(() => {
    if (introReady) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [introReady]);

  return (
    <HiddenProjectsProvider>
      <IntroContext.Provider value={introReady}>
        {/* The site renders right away (so its text exists for search engines and
            is ready the moment the loader lifts); the loader is an overlay on top. */}
        <LoadingScreen onComplete={() => setIntroReady(true)} />
        {/* Stars behind every section and the gaps between them (not on the hero) */}
        <StarField />
        <div className="container mx-auto max-w-7xl">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Experiences />
            <Testimonial />
            <Contact />
          </main>
        </div>
        <Footer />
      </IntroContext.Provider>
    </HiddenProjectsProvider>
  );
};

export default App;
