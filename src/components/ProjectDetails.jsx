import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";

// Pending "remove the popup's history entry" timer (see the history effect below).
let pendingHistoryBack = null;

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  cleanBanner,
  tags,
  href,
  extraLinks,
  noLink,
  closeModal,
}) => {
  useEffect(() => {
    // Lock page scroll on <html>: with html overflow-x set in CSS, body's
    // overflow no longer applies to the page viewport.
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") closeModal(); };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [closeModal]);

  // Phone "Back" button closes the popup instead of leaving the site
  const closeRef = useRef(closeModal);
  closeRef.current = closeModal;
  useEffect(() => {
    // React StrictMode (dev) mounts → unmounts → re-mounts effects. Removing the history
    // entry is deferred a tick, so an immediate re-mount reuses the entry instead of its
    // history.back() landing on the fresh popup and closing it straight away.
    if (pendingHistoryBack) {
      clearTimeout(pendingHistoryBack);
      pendingHistoryBack = null;
    } else {
      window.history.pushState({ projectModal: true }, "");
    }
    let closedByBack = false;
    const onPop = () => {
      if (window.history.state?.projectModal) return;
      closedByBack = true;
      closeRef.current();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      // Closed with the X / Escape / backdrop: remove the extra history entry
      if (!closedByBack && window.history.state?.projectModal) {
        pendingHistoryBack = setTimeout(() => {
          pendingHistoryBack = null;
          if (window.history.state?.projectModal) window.history.back();
        }, 0);
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        style={{ backgroundColor: "rgba(3,4,18,0.65)", backdropFilter: "blur(10px)" }}
        onClick={closeModal}
      >
        {/* Modal */}
        <motion.div
          className={`relative w-full max-w-3xl max-h-[92dvh] md:max-h-[88dvh] flex flex-col rounded-[22px] md:rounded-2xl max-md:[&::-webkit-scrollbar]:hidden max-md:[scrollbar-width:none] overflow-y-auto ${cleanBanner ? "" : "roomy:overflow-hidden"} glass-frame [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-lavender/30`}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header: image, with the title overlaid on roomy screens and stacked below it on phones */}
          <div className="relative shrink-0">
          {cleanBanner ? (
            <div className="relative w-full overflow-hidden bg-black">
              {/* The bottom of the picture fades to black behind the name and tagline,
                  then the black dissolves into the card, so there is no hard edge. */}
              <img src={image} alt={title} className="block w-full h-auto" />
              <div
                className="absolute inset-x-0 -bottom-px h-[38%]"
                style={{ background: "linear-gradient(to top, #0e1125 0%, rgba(8,9,20,0.88) 30%, rgba(0,0,0,0.55) 58%, transparent 100%)" }}
              />
            </div>
          ) : (
          <div className="relative w-full md:aspect-video roomy:aspect-[16/7] short:aspect-auto short:h-28 overflow-hidden">
            <img
              src={image}
              alt={title}
              className="block w-full h-auto md:absolute md:inset-0 md:h-full md:object-cover short:absolute short:inset-0 short:h-full short:object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06091f] via-transparent md:via-[#06091f]/30 to-transparent" />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#06091f]/40 to-transparent" />
          </div>
          )}

            {/* Title: below the image on phones, over it on roomy screens */}
            <div className={`px-4 pt-3 md:px-6 md:pt-1 ${cleanBanner ? "relative -mt-8 md:-mt-16 [text-shadow:0_2px_12px_rgba(3,4,18,0.9)]" : "roomy:absolute roomy:bottom-0 roomy:left-0 roomy:p-6"}`}>
              <motion.h3
                className="text-[22px] md:text-2xl roomy:text-3xl font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
              >
                {/* Phones: project name, then its subtitle on a smaller line */}
                {title.split("|")[0].trim()}
                {title.includes("|") && (
                  <span className="block mt-1 text-[13px] md:text-base font-medium leading-snug text-[#a78bfa] md:text-[#c4b5fd]">
                    {title.split("|").slice(1).join("|").trim()}
                  </span>
                )}
              </motion.h3>
              {description && (
                <motion.p
                  className="mt-2 text-[13px] md:text-sm leading-relaxed text-neutral-400 md:text-neutral-300 max-w-lg"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.4 }}
                >
                  {description}
                </motion.p>
              )}
            </div>

            {/* Close button */}
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-3 right-3 md:top-4 md:right-4 w-9 h-9 md:w-8 md:h-8 rounded-full bg-black/55 md:bg-black/40 border border-white/20 md:border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-200 backdrop-blur-sm"
            >
              <img src="assets/close.svg" className="w-4 h-4 opacity-70" alt="close" />
            </button>
          </div>

          {/* Scrollable body */}
          <div className={`p-4 space-y-4 md:p-6 md:space-y-6 ${cleanBanner ? "shrink-0" : "roomy:flex-1 roomy:min-h-0 roomy:overflow-y-auto"} [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-lavender/30`}>

            {/* Bullet points */}
            <ul className="space-y-2 max-md:rounded-2xl max-md:border max-md:border-white/10 max-md:bg-white/[0.04] max-md:p-3.5 md:space-y-3">
              {subDescription.map((point, i) => (
                <motion.li
                  key={i}
                  className="flex gap-2.5 md:gap-3 items-start"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.35 }}
                >
                  <motion.span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-lavender shrink-0"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.25, ease: "backOut" }}
                  />
                  <p className="text-[12.5px] md:text-sm text-neutral-300 leading-relaxed">{point}</p>
                </motion.li>
              ))}
            </ul>

            {/* Footer: tags + link */}
            <div className="max-md:contents md:pt-5 md:border-t md:border-white/8 flex flex-col md:flex-row md:items-center justify-between gap-3.5 md:gap-4">
              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 md:gap-2 min-w-0 max-md:mt-3.5">
                {tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full text-[11px] md:text-xs bg-white/5 border border-white/10 text-neutral-400"
                  >
                    {tag.path && (
                      <img src={tag.path} alt={tag.name} className="w-3.5 h-3.5 rounded-sm object-contain" />
                    )}
                    {tag.name}
                  </span>
                ))}
              </div>

              {/* CTA */}
              {/* Phones: only the button stays pinned to the bottom of the popup */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0 max-md:sticky max-md:bottom-0 max-md:z-10 max-md:-mx-4 max-md:-mb-4 max-md:bg-gradient-to-t max-md:from-[#080b21]/80 max-md:to-transparent max-md:px-4 max-md:py-3">
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-cta inline-flex items-center justify-center gap-2 max-md:flex-1 px-3.5 md:px-6 py-3 md:py-2.5 rounded-full text-[13px] md:text-sm font-semibold text-white border border-transparent hover:-translate-y-0.5 transition-transform duration-200"
                  >
                    View Project
                    <img src="assets/arrow-up.svg" className="w-3.5 h-3.5 opacity-70" alt="" />
                  </a>
                )}
                {extraLinks?.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-cta inline-flex items-center justify-center gap-2 max-md:flex-1 px-3.5 md:px-6 py-3 md:py-2.5 rounded-full text-[13px] md:text-sm font-semibold text-white border border-transparent hover:-translate-y-0.5 transition-transform duration-200"
                  >
                    {link.title || link.label}
                    <img src="assets/arrow-up.svg" className="w-3.5 h-3.5 opacity-70" alt="" />
                  </a>
                ))}
                {!href && !extraLinks?.length && !noLink && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-lavender/60 border border-dashed border-lavender/25 rounded-full bg-lavender/5">
                    Under NDA · Not publicly available
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectDetails;
