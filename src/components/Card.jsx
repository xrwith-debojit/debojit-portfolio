import { motion } from "motion/react";

const finePointer =
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Chips move as soon as you swipe (touch) or click and drag (mouse) on them. `touch-none`
// hands the swipe to the chip; swiping anywhere else in the tile still scrolls the page.
const Card = ({ style, text, image, containerRef }) => {
  const shared = {
    drag: true,
    dragConstraints: containerRef,
    dragElastic: finePointer ? 1 : 0.2,
    whileHover: finePointer ? { scale: 1.05 } : undefined,
    whileTap: { scale: 1.12, zIndex: 30 },
    whileDrag: { scale: 1.12, zIndex: 30 },
    style: { ...style, WebkitTouchCallout: "none" },
    onContextMenu: (e) => e.preventDefault(), // no long-press "save image" menu
  };
  const grab = "touch-none select-none cursor-grab active:cursor-grabbing";

  return image && !text ? (
    // The padding / negative margin widens the target around the small logos.
    <motion.img
      className={`absolute box-content w-11 md:w-15 p-2 -m-2 ${grab}`}
      src={image}
      alt={`${image.split("/").pop().replace(/[-.].*$/, "")} logo`}
      draggable={false} // otherwise the browser's own image drag takes the first attempt
      {...shared}
    />
  ) : (
    <motion.div
      className={`absolute px-1 py-2.5 text-base md:py-4 md:text-xl text-center rounded-full ring ring-gray-700 font-extralight bg-storm w-[9rem] md:w-[12rem] ${grab}`}
      {...shared}
    >
      {text}
    </motion.div>
  );
};

export default Card;
