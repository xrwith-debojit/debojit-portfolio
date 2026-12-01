import { motion } from "motion/react";

// One accent per role (the dock's purple, then the site's pink and teal).
const ACCENTS = ["#a78bfa", "#f472b6", "#5eead4"];

// Simple liquid-glass rows, one per role. The glass fades in through --glass
// (not opacity, which makes Chrome drop the backdrop blur until the fade ends).
const rowIn = (i) => ({
  initial: { "--glass": 0, opacity: 0, y: 14 },
  whileInView: { "--glass": 1, opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8% 0px" },
  transition: {
    delay: i * 0.12,
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
    opacity: { delay: i * 0.12, duration: 0.01 },
  },
});

export const Timeline = ({ data }) => (
  <section className="c-space mt-20 md:mt-30" id="academics">
    <div className="flex items-end gap-4 mb-2">
      <h2 className="text-heading">Experience</h2>
      <span className="mb-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-lavender/10 border border-lavender/20 text-lavender/70 tracking-widest">
        CAREER
      </span>
    </div>
    <p className="text-sm text-neutral-500 mb-8 max-w-lg">Where I&apos;ve worked and what I shipped.</p>

    <ol className="flex flex-col gap-3">
      {data.map((item, i) => {
        const [company, place] = item.job.split(" · ");
        const accent = ACCENTS[i % ACCENTS.length];
        return (
          <motion.li key={item.title} className="exp-row liquid group" style={{ borderRadius: 22 }} {...rowIn(i)}>
            <span
              aria-hidden="true"
              className="dock-lens opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ borderRadius: "inherit" }}
            />
            <div className="relative grid gap-1.5 md:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)_auto] md:items-center md:gap-8">
              {/* Header: role (white) → company (accent) → location (muted) */}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${item.current ? "animate-pulse" : ""}`}
                    style={{ background: accent, boxShadow: `0 0 8px ${accent}99` }}
                  />
                  <h3 className="min-w-0 text-[15px] font-semibold leading-snug text-white md:truncate">{item.title}</h3>
                </div>
                <p className="mt-1 pl-4 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px]">
                  <span className="font-medium" style={{ color: accent }}>{company}</span>
                  {place ? (
                    <span className="inline-flex items-center gap-1 text-[12px] text-white/40">
                      <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                      {place}
                    </span>
                  ) : null}
                </p>
              </div>

              {/* Summary (soft white) + short description lines (dim, accent dots) */}
              {item.summary && (
                <div className="pl-4 md:pl-0">
                  <p className="text-[13px] leading-relaxed text-white/80 group-hover:text-white/90 transition-colors">
                    {item.summary}
                  </p>
                  {item.points?.length > 0 && (
                    <ul className="mt-1 space-y-0.5">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-[12px] leading-relaxed text-white/45 group-hover:text-white/60 transition-colors">
                          <span className="mt-[7px] w-1 h-1 rounded-full shrink-0" style={{ background: accent, opacity: 0.75 }} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Date: accent text in a small glass pill */}
              <span className="ml-4 md:ml-0 justify-self-start md:justify-self-end">
                <span
                  className="inline-block px-2.5 py-1 rounded-full font-mono text-[10.5px] tracking-[0.1em] uppercase whitespace-nowrap"
                  style={{ color: accent, background: `${accent}14`, boxShadow: `inset 0 0 0 1px ${accent}33` }}
                >
                  {item.date}
                </span>
              </span>
            </div>
          </motion.li>
        );
      })}
    </ol>
  </section>
);
