import { useEffect, useState } from "react";

// True while the element is on (or near) the screen. Used to pause animations
// nobody can see, which saves a lot of battery and keeps phones smooth.
export function useOnScreen(ref, margin = "200px") {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return visible;
}

// Same idea, but calls back instead of re-rendering (for canvas loops).
export function observeOnScreen(el, onChange, margin = "200px") {
  if (!el || typeof IntersectionObserver === "undefined") return () => {};
  const io = new IntersectionObserver(([entry]) => onChange(entry.isIntersecting), {
    rootMargin: margin,
  });
  io.observe(el);
  return () => io.disconnect();
}

export const isTouchDevice = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(hover: none), (pointer: coarse)").matches;
