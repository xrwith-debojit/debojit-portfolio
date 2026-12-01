import { AnimatePresence, motion } from "motion/react";
import { Suspense, lazy, useEffect, useRef, useState } from "react";

// The 3D astronaut lives in its own chunk (keeps three.js out of the first download).
// Start fetching it right away so it shows up as early as before.
const loadAstronaut = () => import("./LoadingAstronaut");
loadAstronaut();
const LoadingAstronaut = lazy(loadAstronaut);

const TAGLINES = [
  "Initializing XR Environment...",
  "Loading Reality...",
  "Calibrating Spatial Systems...",
  "Preparing Immersive Experience...",
];

const LINE1 = "Almost there,";
const LINE2 = "Good things take time";

// Group letters by word so a line can only wrap between words (never "tim / e").
// Spaces keep their place in the index so the typing delays stay the same.
const lettersByWord = (text) => {
  let i = 0;
  const words = text.split(" ");
  return words.map((w, wi) => ({
    key: wi,
    letters: [...(wi < words.length - 1 ? w + " " : w)].map((ch) => ({ ch, i: i++ })),
  }));
};

const stars = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  duration: 2 + Math.random() * 3,
  delay: Math.random() * 4,
  size: Math.random() < 0.15 ? 3 : Math.random() < 0.35 ? 2 : 1,
}));

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const start = performance.now();
    const interval = setInterval(() => {
      // Same look as before (random steps every 300ms), but never behind the clock,
      // so a busy device can't stretch the loader past ~5 seconds.
      const byClock = ((performance.now() - start) / 5000) * 100;
      progressRef.current = Math.min(100, Math.max(progressRef.current + Math.random() * 7 + 2.5, byClock));
      setProgress(Math.floor(progressRef.current));
      if (progressRef.current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 1200);
        }, 600);
      }
    }, 300);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const interval = setInterval(
      () => setTaglineIndex((i) => (i + 1) % TAGLINES.length),
      1800
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background: "radial-gradient(ellipse at 50% 35%, #1f1e39 0%, #06091f 55%, #030412 100%)",
          }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* DG monogram */}
          <motion.div
            className="absolute top-6 left-8 flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span
              className="font-exo font-black text-sm tracking-[0.2em]"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              DG
            </span>
            <span className="text-[10px] font-mono tracking-widest text-neutral-600 uppercase">Portfolio</span>
          </motion.div>
          {/* Ambient glow blobs */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-lavender/10 blur-[140px]" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-royal/10 blur-[120px]" />
            <div className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full bg-aqua/5 blur-[80px]" />
          </div>

          {/* Stars */}
          <div className="pointer-events-none absolute inset-0">
            {stars.map((s) => (
              <motion.div
                key={s.id}
                className="absolute rounded-full bg-white"
                style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
                animate={{ opacity: [0.1, 0.9, 0.1], scale: [0.8, 1.4, 0.8] }}
                transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>

          {/* 3D Astronaut */}
          <div className="relative flex items-center justify-center">
            <motion.div
              className="absolute rounded-full border border-lavender/20"
              style={{ width: 220, height: 220 }}
              animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute rounded-full border border-royal/10"
              style={{ width: 280, height: 280 }}
              animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            />
            <div style={{ width: 260, height: 260 }}>
              <Suspense fallback={null}>
                <LoadingAstronaut />
              </Suspense>
            </div>
          </div>

          {/* Hero text */}
          <div className="mt-4 flex flex-col items-center gap-1 px-6 text-center">
            {/* Line 1 — white, typewriter */}
            <div className="flex flex-wrap justify-center">
              {lettersByWord(LINE1).map((w) => (
                <span key={w.key} className="inline-flex whitespace-nowrap">
                {w.letters.map(({ ch: letter, i }) => (
                <motion.span
                  key={i}
                  className="font-black text-white"
                  style={{
                    fontSize: "clamp(2.25rem, 9.5vw, 5.5rem)",
                    lineHeight: 1.1,
                    textShadow: "0 0 40px rgba(255,255,255,0.12)",
                    whiteSpace: "pre",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.01 }}
                >
                  {letter}
                </motion.span>
              ))}
                </span>
              ))}
            </div>

            {/* Line 2 — gradient, typewriter */}
            <div className="flex flex-wrap justify-center items-end">
              {lettersByWord(LINE2).map((w) => (
                <span key={w.key} className="inline-flex whitespace-nowrap">
                {w.letters.map(({ ch: letter, i }) => (
                <motion.span
                  key={i}
                  className="font-black"
                  style={{
                    fontSize: "clamp(1.15rem, 5.2vw, 3rem)",
                    lineHeight: 1.1,
                    background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 40%, #ec4899 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 0 20px rgba(167,139,250,0.5))",
                    whiteSpace: "pre",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: 0.3 + LINE1.length * 0.07 + 0.5 + i * 0.07,
                    duration: 0.01,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
                </span>
              ))}
              {/* Animated dots after line 2 */}
              <div className="flex items-end gap-1.5 ml-1.5 pb-[0.35rem] md:gap-2 md:ml-2 md:pb-[0.45rem]">
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={`d2-${d}`}
                    className="block rounded-full"
                    style={{
                      width: 8,
                      height: 8,
                      background: "linear-gradient(135deg, #a78bfa, #ec4899)",
                    }}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{
                      scale: [0.6, 1.4, 0.6],
                      opacity: [0, 0.3, 1, 0.3],
                      boxShadow: [
                        "0 0 0px rgba(167,139,250,0)",
                        "0 0 4px rgba(167,139,250,0.3)",
                        "0 0 14px rgba(167,139,250,1), 0 0 28px rgba(236,72,153,0.6)",
                        "0 0 4px rgba(167,139,250,0.3)",
                      ],
                    }}
                    transition={{
                      delay: 0.3 + LINE1.length * 0.07 + 0.5 + LINE2.length * 0.07 + 0.3 + d * 0.5,
                      duration: 1.8,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Divider */}
            <motion.div
              className="mt-3 h-px bg-gradient-to-r from-transparent via-lavender/60 to-transparent"
              initial={{ width: 0 }}
              animate={{ width: 300 }}
              transition={{
                delay: 0.3 + (LINE1.length + LINE2.length) * 0.07 + 0.8,
                duration: 0.8,
                ease: "easeOut",
              }}
            />
          </div>

          {/* Bottom section */}
          <div className="mt-6 flex w-full max-w-sm flex-col items-center gap-2 px-6">
            {/* Tagline */}
            <div className="flex h-6 items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={taglineIndex}
                  className="text-center whitespace-nowrap text-[0.65rem] uppercase tracking-[0.16em] text-lavender/80 md:text-[0.75rem] md:tracking-[0.3em]"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                >
                  {TAGLINES[taglineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Progress bar */}
            <div className="relative w-full">
              <div className="w-full rounded-full bg-white/[0.06] overflow-hidden" style={{ height: 5 }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #5c33cc, #a78bfa, #ec4899)",
                    boxShadow: "0 0 12px rgba(167,139,250,0.9), 0 0 24px rgba(124,58,237,0.5)",
                    width: `${progress}%`,
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Percentage */}
            <p className="font-exo text-xs tracking-widest text-lavender/50">{progress}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
