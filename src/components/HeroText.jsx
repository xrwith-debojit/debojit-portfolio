import { motion } from "motion/react";
import { FlipWords } from "./FlipWords";
import { useIntroReady } from "../App";

const HeroText = () => {
  // Play the intro once the loading screen lifts (the page renders underneath it)
  const ready = useIntroReady();
  const show = ready ? "visible" : "hidden";
  const words = ["Immersive", "Modern", "Scalable", "Interactive"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };
  return (
    <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
      {/* Desktop View */}
      <div className="flex-col hidden md:flex c-space">
        <motion.h1
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate={show}
          transition={{ delay: 1 }}
        >
          Hi I'm Debojit
        </motion.h1>
        <div className="flex flex-col items-start">
          <motion.p
            className="text-5xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate={show}
            transition={{ delay: 1.2 }}
          >
            A Developer <br /> Dedicated to Crafting
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate={show}
            transition={{ delay: 1.5 }}
          >
            <FlipWords
              words={words}
              running={ready}
              className="font-black text-white text-8xl"
            />
          </motion.div>
          <motion.p
            className="text-4xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate={show}
            transition={{ delay: 1.8 }}
          >
            XR Solutions
          </motion.p>
        </div>
      </div>
      {/* Mobile View */}
      <div className="flex- flex-col space-y-6 md:hidden">
        <motion.h1
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate={show}
          transition={{ delay: 1 }}
        >
          Hi,I'm Debojit
        </motion.h1>
        <div>
          <motion.p
            className="text-5xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate={show}
            transition={{ delay: 1.2 }}
          >
            Building
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate={show}
            transition={{ delay: 1.5 }}
          >
            <FlipWords
              words={words}
              running={ready}
              className="font-bold text-white text-[clamp(2.5rem,13vw,4.5rem)]"
              // Phones: no 2x scale / sideways slide on exit. That animation made
              // the page wider than the screen, so phones kept re-zooming.
              exit={{ opacity: 0, y: -24, filter: "blur(8px)", position: "absolute", left: 0, right: 0 }}
            />
          </motion.div>
          <motion.p
            className="text-4xl font-black text-neutral300"
            variants={variants}
            initial="hidden"
            animate={show}
            transition={{ delay: 1.8 }}
          >
            Web Applications
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default HeroText;
