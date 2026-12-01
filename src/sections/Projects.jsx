import { useState } from "react";
import Project from "../components/Project";
import { myProjects } from "../constants";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useHiddenProjects } from "../App";

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 12, stiffness: 60 });
  const springY = useSpring(y, { damping: 12, stiffness: 60 });
  const [preview, setPreview] = useState(null);
  const [activeTitle, setActiveTitle] = useState("");
  const { showHidden } = useHiddenProjects();

  const handleMouseMove = (e) => {
    x.set(e.clientX + 24);
    y.set(e.clientY + 24);
  };

  const handlePreview = (image, title) => {
    setPreview(image);
    setActiveTitle(title);
  };

  // Filter projects based on showHidden state
  const filteredProjects = myProjects.filter(project => {
    if (project.hidden && !showHidden) {
      return false;
    }
    return true;
  });

  return (
    <section
      id="work"
      onMouseMove={handleMouseMove}
      className="relative c-space section-spacing"
    >
      {/* Header */}
      <div className="flex items-end gap-2.5 md:gap-4 mb-3">
        <h2 className="font-bold whitespace-nowrap text-[length:clamp(1.3rem,6.6vw,1.875rem)] md:text-4xl">Selected Projects</h2>
        <span className="mb-1 shrink-0 whitespace-nowrap px-2 md:px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-medium bg-lavender/10 border border-lavender/20 text-lavender/70 tracking-widest">
          {filteredProjects.length} WORKS
        </span>
      </div>

      {/* Subheading */}
      <p className="text-sm text-neutral-500 mb-10 max-w-lg">
        A collection of XR, AI, and full-stack builds — click any project to explore details.
      </p>

      {/* Project list */}
      {filteredProjects.map((project, index) => (
        <Project
          key={project.id}
          index={index}
          {...project}
          setPreview={(img) => handlePreview(img, project.title)}
        />
      ))}

      {/* Cursor preview */}
      {preview && (
        <motion.div
          className="fixed top-0 left-0 z-50 pointer-events-none overflow-hidden rounded-xl shadow-2xl border border-white/8"
          style={{ x: springX, y: springY, width: 300, height: 190 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          <img
            src={preview}
            className="w-full h-full object-cover"
            alt="preview"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          {/* Title caption */}
          <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
            <p className="text-xs font-medium text-white/90 leading-snug line-clamp-1">
              {activeTitle}
            </p>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Projects;
