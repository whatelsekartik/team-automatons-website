"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/useMediaQuery";

/**
 * Scroll-linked parallax frame. The media is slightly oversized and drifts
 * vertically as the frame crosses the viewport, so it feels layered behind glass.
 */
export default function ParallaxMedia({ children, className, distance = 8 }) {
  const ref = useRef(null);
  const rawReduce = useReducedMotion();
  const hydrated = useHydrated();
  const reduce = hydrated && rawReduce === true;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${distance}%`, `${distance}%`]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={
          reduce
            ? { top: `-${distance}%`, bottom: `-${distance}%` }
            : { y, top: `-${distance}%`, bottom: `-${distance}%` }
        }
        className="absolute left-0 right-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
