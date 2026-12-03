import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useHiddenProjects } from "../App";

const CERTIFICATE_ICON = (
  <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px] shrink-0" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const DROPDOWN_ITEMS = [
  {
    label: "View in browser",
    href: "/XRResume_Debojit.pdf",
    target: "_blank",
    download: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px] shrink-0" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Download PDF",
    href: "/XRResume_Debojit.pdf",
    target: "_self",
    download: "XRResume_Debojit.pdf",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px] shrink-0" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
    ),
  },
  {
    // Only shown after the visitor types "unlock" in the contact form.
    label: "View projects",
    href: "/Projects_History.pdf",
    target: "_blank",
    download: null,
    unlockOnly: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px] shrink-0" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
      </svg>
    ),
  },
];

// Also unlock-only; listed under "Certificates" in the Resume menu.
const CERTIFICATES = [
  { label: "GITCS Internship", href: "/GITCS_Certificate.pdf" },
  { label: "Volga Internship", href: "/Volga_Certificate.pdf" },
  { label: "Oracle AI Associate", href: "/Oracle_AI_Associate_Certificate.pdf" },
  { label: "Oracle GenAI", href: "/Oracle_GenAI_Certificate.pdf" },
];

// Opens on hover with a mouse; tap, click or Enter toggles it.
function CertificatesMenu({ delay, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;

  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.2 }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHovered(false); }}
    >
      <button
        type="button"
        onClick={() => setPinned((v) => !v)}
        className="dock-menu-item group w-full cursor-pointer"
        aria-expanded={open}
      >
        <span className={`dock-lens group-hover:opacity-100 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} />
        <span className={`group-hover:text-[#a78bfa] transition-colors duration-200 ${open ? "text-[#a78bfa]" : "text-white/60"}`}>{CERTIFICATE_ICON}</span>
        <span>Certificates</span>
        <svg viewBox="0 0 24 24" fill="none" className={`ml-auto w-3 h-3 text-white/50 transition-transform duration-200 ${open ? "rotate-180" : ""}`} stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dock-submenu">
              {CERTIFICATES.map(({ label, href }) => (
                <a
                  key={label}
                  role="menuitem"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onSelect}
                  className="dock-submenu-item"
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ResumeDropdown({ onOpenChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { showHidden } = useHiddenProjects();
  const items = DROPDOWN_ITEMS.filter((item) => !item.unlockOnly || showHidden);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  // The dock unmounts this item when it collapses; make sure it doesn't stay "open".
  useEffect(() => () => onOpenChange?.(false), [onOpenChange]);

  return (
    <motion.div ref={ref} layout transition={{ type: "spring", stiffness: 500, damping: 37 }} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`dock-item ${open ? "is-active" : ""}`}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {open && <span className="dock-lens" />}
        <DockIcon name="resume" />
        <span>Resume</span>
        <motion.svg
          viewBox="0 0 24 24" fill="none" className="dock-chevron w-3 h-3" stroke="currentColor" strokeWidth={2.5}
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </motion.svg>
      </button>

      {/* Dropdown — same liquid-glass look as the dock */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            className="dock-menu liquid absolute right-0 top-full mt-3 w-60 z-50"
            style={{ transformOrigin: "top right" }}
            // Never animate the panel's own opacity: Chrome drops backdrop-filter while an
            // element is semi-transparent, so the glass would pop in at the end. Instead the
            // glass strength (--glass) and the content fade in, and the panel only scales.
            initial={{ "--glass": 0, y: -8, scale: 0.9 }}
            animate={{ "--glass": 1, y: 0, scale: 1 }}
            exit={{ "--glass": 0, y: -6, scale: 0.94, transition: { duration: 0.16, ease: [0.4, 0, 1, 1] } }}
            transition={{ type: "spring", stiffness: 500, damping: 34 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: 0.18 }}
            >
            <div className="flex items-center gap-3 px-3 pt-2 pb-2.5">
              <span className="dock-menu-badge">
                <DockIcon name="resume" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-white leading-tight">Debojit Ghosh</p>
                <p className="text-[11px] text-white/50 leading-tight mt-0.5">XR Developer · Resume</p>
              </div>
            </div>

            <div className="dock-menu-sep" />

            {items.map(({ label, href, target, download, icon }, i) => (
              <motion.a
                key={label}
                role="menuitem"
                href={href}
                target={target}
                rel="noopener noreferrer"
                {...(download ? { download } : {})}
                onClick={() => setOpen(false)}
                className="dock-menu-item group"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 + i * 0.05, duration: 0.2 }}
              >
                <span className="dock-lens opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                <span className="text-white/60 group-hover:text-[#a78bfa] transition-colors duration-200">{icon}</span>
                <span>{label}</span>
                <svg viewBox="0 0 24 24" fill="none" className="ml-auto w-3 h-3 text-white/0 group-hover:text-white/50 transition-colors duration-200" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </motion.a>
            ))}
            {showHidden && (
              <CertificatesMenu delay={0.04 + items.length * 0.05} onSelect={() => setOpen(false)} />
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const NAV_LINKS = [
  { label: "Home",     href: "#home"      },
  { label: "About",    href: "#about"     },
  { label: "Projects", href: "#work"      },
  { label: "Experience", href: "#academics" },
  { label: "Contact",  href: "#contact"   },
];

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);
  return active;
}

const ICON_PATHS = {
  home: (
    <>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </>
  ),
  work: (
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  ),
  academics: (
    <>
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
    </>
  ),
  contact: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  resume: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
      <path d="M10 9H8" />
    </>
  ),
};

function DockIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      className="shrink-0"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

// Collapse once the page has been scrolled down past this point...
const COLLAPSE_AFTER = 300;
// ...and only open up again when back near the top (or on hover).
const EXPAND_BEFORE = 160;

// Springy layout transition for the dock shrinking / growing.
const DOCK_SPRING = { type: "spring", stiffness: 500, damping: 37, mass: 1 };

// Name pill <-> dock: position/size ride the dock's spring so pill and dock move as one;
// the glass (--glass) fades on a short ease so it is gone right as the pill lands.
const BRAND_TRANSITION = {
  layout: DOCK_SPRING,
  default: { duration: 0.32, ease: [0.4, 0, 0.2, 1] },
};
// Items that appear when the dock expands are laid out at their final spot right away,
// while the dock's glass is still springing open — so on their own they would float
// outside the glass. Fade each one in as the glass reaches it: further-out items later.
const itemReveal = (order) => ({
  layout: DOCK_SPRING,
  opacity: { duration: 0.14, delay: 0.06 + order * 0.03, ease: "easeOut" },
});

// Into the dock: hold the pill's glass while it is still outside the dock, then let it
// drop away (ease-in) right as the pill lands (~250ms, when the spring settles).
const BRAND_INTO_DOCK = {
  layout: DOCK_SPRING,
  default: { duration: 0.26, ease: [0.55, 0, 1, 0.45] },
};

const Navbar = () => {
  const active = useActiveSection();
  const [collapsed, setCollapsed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touchOpen, setTouchOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  // Skip the item fade-in on the very first paint; only fade items the dock reveals later.
  const hasMounted = useRef(false);
  useEffect(() => { hasMounted.current = true; }, []);
  // The standalone name pill only fits beside the expanded dock from 1240px up.
  const [wideScreen, setWideScreen] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1240px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1240px)");
    const onChange = (e) => setWideScreen(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const goingDown = y > lastY;
      if (y < EXPAND_BEFORE) {
        setCollapsed(false);
      } else if (goingDown && y > COLLAPSE_AFTER) {
        setCollapsed(true);
        setTouchOpen(false);
      }
      lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const expanded = !collapsed || hovered || touchOpen || resumeOpen;

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  // On touch screens there is no hover: the first tap on a collapsed dock opens it.
  const handleDockClickCapture = (e) => {
    if (!expanded) {
      e.preventDefault();
      e.stopPropagation();
      setTouchOpen(true);
    }
  };

  const onPointerEnter = (e) => { if (e.pointerType === "mouse") setHovered(true); };
  const onPointerLeave = (e) => { if (e.pointerType === "mouse") setHovered(false); };

  const visibleLinks = expanded ? NAV_LINKS : NAV_LINKS.filter((l) => l.href.slice(1) === active);

  return (
    <header>
      {/* Logo — top left in its own liquid-glass pill. Once the page is scrolled down the
          whole pill (glass + name) travels into its slot in the dock on the dock's own spring,
          and its glass dissolves into the dock's. Shared layoutIds, no exit animation, so
          there is no cross-fade and the name stays fully visible the whole way. */}
      {!collapsed && wideScreen && (
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="fixed z-50 flex items-center h-[60px] left-[max(20px,calc((100vw-80rem)/2+20px))] text-xl font-bold text-white/80 hover:text-white transition-colors duration-200"
          style={{ top: "max(14px, env(safe-area-inset-top))" }}
        >
          {/* .liquid sets position: relative, so it lives on an inner pill to keep the link fixed.
              The glass fades through --glass, not opacity, so the blur never pops. */}
          <motion.span
            layoutId="brand-shell"
            className="brand-pill liquid flex items-center h-full px-6"
            style={{ borderRadius: 999 }}
            initial={{ "--glass": 0 }}
            animate={{ "--glass": 1 }}
            transition={BRAND_TRANSITION}
          >
            <motion.span layoutId="brand-name" transition={BRAND_TRANSITION} className="relative z-[1] whitespace-nowrap">
              Debojit Ghosh
            </motion.span>
          </motion.span>
        </a>
      )}

      {/* Floating dock */}
      <div className="dock-wrap">
        <motion.nav
          layout
          transition={DOCK_SPRING}
          className="dock liquid"
          style={{ borderRadius: 999 }}
          aria-label="Primary"
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
          onFocus={() => setHovered(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false); }}
          onClickCapture={handleDockClickCapture}
        >
          {collapsed && (
            <motion.div key="brand" layout transition={DOCK_SPRING} className="dock-brand-wrap">
              {/* Same glass shell as the standalone pill; it arrives with full glass and
                  dissolves into the dock's glass while it settles. */}
              <motion.a
                layoutId="brand-shell"
                href="#home"
                onClick={(e) => handleClick(e, "#home")}
                className="dock-item dock-brand brand-pill liquid"
                style={{ borderRadius: 999 }}
                initial={{ "--glass": wideScreen ? 1 : 0 }}
                animate={{ "--glass": 0 }}
                transition={BRAND_INTO_DOCK}
              >
                <motion.span layoutId="brand-name" transition={BRAND_INTO_DOCK} className="whitespace-nowrap">
                  Debojit Ghosh
                </motion.span>
              </motion.a>
              <span className="dock-brand-sep" aria-hidden="true" />
            </motion.div>
          )}

          {visibleLinks.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = active === id;
            const order = NAV_LINKS.findIndex((l) => l.href === href);
            return (
              <motion.div
                key={href}
                layout
                initial={hasMounted.current ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={itemReveal(order)}
              >
                <a
                  href={href}
                  onClick={(e) => handleClick(e, href)}
                  className={`dock-item ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dock-lens"
                      className="dock-lens"
                      transition={DOCK_SPRING}
                    />
                  )}
                  <DockIcon name={id} />
                  <span>{label}</span>
                </a>
              </motion.div>
            );
          })}

          {expanded && (
            <motion.div
              layout
              initial={hasMounted.current ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={itemReveal(NAV_LINKS.length)}
            >
              <ResumeDropdown onOpenChange={setResumeOpen} />
            </motion.div>
          )}
        </motion.nav>
      </div>
    </header>
  );
};

export default Navbar;
