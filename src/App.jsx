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
