import { useState } from "react";
import { motion } from "motion/react";
import ProjectDetails from "./ProjectDetails";

// Only devices with a real hovering pointer get the cursor-following preview;
// on touch screens a tap fires mouseenter but never mouseleave, so it would stick.
const canHover =
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const Project = ({
  index,
  title,
  description,
  subDescription,
  href,
  extraLinks,
  noLink,
  image,
  cleanBanner,
  tags,
  setPreview,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        className="group relative cursor-pointer my-2"
        onMouseEnter={() => canHover && setPreview(image)}
        onMouseLeave={() => setPreview(null)}
        onClick={() => {
          setPreview(null);
          setIsOpen(true);
        }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Card border + frosted bg: the page's star field shows through blurred.
            Inline style on purpose: the production CSS minifier rewrites a backdrop-filter
            rule to the -webkit- prefix only, which Chrome ignores. */}
        <div
          className="absolute inset-0 rounded-2xl border border-white/[0.08] group-hover:border-lavender/30 transition-colors duration-300 pointer-events-none"
          style={{
            // Clear glass: a light sheen on top, stars still visible through it (only softened)
            background: "linear-gradient(180deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0) 60%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 0 rgba(255,255,255,0.03), inset 1px 0 0 rgba(255,255,255,0.04), inset -1px 0 0 rgba(255,255,255,0.04)",
            backdropFilter: "blur(1.5px) saturate(140%)",
            WebkitBackdropFilter: "blur(1.5px) saturate(140%)",
          }}
        />
        {/* Hover glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ boxShadow: "0 0 30px rgba(122,87,219,0.08)" }}
        />

        <div className="relative flex items-center justify-between gap-3 px-4 py-4 md:gap-6 md:px-5 md:py-6">
          {/* Left: index + title + tags */}
          <div className="flex items-start gap-3 min-w-0 md:gap-5">
            {/* Index */}
            <div className="shrink-0 flex flex-col items-center self-stretch pt-1">
              <div className="relative flex items-center justify-center w-7 h-7 rounded-full border border-neutral-800 group-hover:border-lavender/40 bg-white/[0.02] group-hover:bg-lavender/8 transition-all duration-300">
                <span className="text-[10px] font-mono font-semibold text-neutral-600 group-hover:text-lavender/80 transition-colors duration-300 leading-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex-1 w-px mt-1.5 bg-gradient-to-b from-neutral-800 via-neutral-800/40 to-transparent group-hover:from-lavender/30 group-hover:via-lavender/10 transition-colors duration-300" />
            </div>

            {/* Title + tags */}
            <div className="min-w-0">
              <div className="leading-snug">
                <span className="text-lg font-semibold text-neutral-200 group-hover:text-white transition-colors duration-300">
                  {title.includes("|") ? title.split("|")[0].trim() : title}
                </span>
                {title.includes("|") && (
                  <span className="block mt-0.5 text-xs leading-snug font-normal text-neutral-500 md:inline md:mt-0 md:ml-2 md:text-sm">
                    <span className="hidden md:inline">| </span>
                    {title.split("|")[1].trim()}
                  </span>
                )}
              </div>
              {description && (
                <p className="hidden md:block mt-1 text-sm text-neutral-600 line-clamp-1 group-hover:text-neutral-400 transition-colors duration-300">
                  {description}
                </p>
              )}
              {/* Tag pills */}
              <div className="flex flex-wrap gap-1.5 mt-2 md:mt-3">
                {tags.map((tag, ti) => (
                  <span
                    key={tag.id}
                    className={`${ti > 1 ? "hidden md:inline-flex" : "inline-flex"} items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] md:px-2.5 md:text-[11px] bg-white/[0.04] border border-white/[0.07] text-neutral-500 group-hover:border-lavender/15 group-hover:text-neutral-400 transition-all duration-300`}
                  >
                    {tag.path && (
                      <img
                        src={tag.path}
                        alt={tag.name}
                        className="w-3 h-3 rounded-sm object-contain opacity-70"
                      />
                    )}
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: open button */}
          <div className="shrink-0">
            <motion.div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.07] bg-white/[0.02] group-hover:border-lavender/25 group-hover:bg-lavender/[0.07] transition-all duration-300"
              whileHover={{ scale: 1.04 }}
            >
              <span className="hidden sm:block text-[11px] tracking-widest uppercase text-neutral-600 group-hover:text-lavender/70 transition-colors duration-300">
                Open
              </span>
              <img
                src="assets/arrow-right.svg"
                className="w-3.5 h-3.5 opacity-25 group-hover:opacity-80 transition-opacity duration-300"
                alt="open"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {isOpen && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          cleanBanner={cleanBanner}
          tags={tags}
          href={href}
          extraLinks={extraLinks}
          noLink={noLink}
          closeModal={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Project;
