"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Photo from "@/components/ui/Photo";
import { useHydrated } from "@/lib/useMediaQuery";

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

/** The fly-through media frame: Kartikeya at IRC 2025 (from the team's own archive). */
function PortalFrame({ animated = false, style }) {
  const Tag = animated ? motion.div : "div";
  return (
    <Tag
      style={style}
      className="zoom-frame glass glass-edge relative aspect-[16/10] w-[min(80vw,880px)] overflow-hidden rounded-[2rem] md:rounded-[2.5rem]"
    >
      <Photo
        src="/irc/IRC 25 Day1 [DoPy] 39.jpg"
        alt=""
        sizes="(min-width:1024px) 880px, 80vw"
        transform="w_1400"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent"
      />
      <span className="glass glass-pill t-meta absolute right-4 top-4 px-3.5 py-1.5 text-white md:right-6 md:top-6">
        IRC 2025
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6 text-left md:p-10">
        <p className="t-eyebrow">Inside the arena</p>
        <p className="t-h2 mt-3 text-white">Kartikeya in IRC 2025</p>
      </div>
    </Tag>
  );
}

/**
 * Z-axis portal (spec Section 1): a tall runway with a sticky stage. Scrolling
 * drives the media frame toward the camera on an exponential curve; it blurs
 * and dissolves at peak scale, revealing the backdrop word and releasing into
 * the next section. Reduced-motion visitors get a static frame instead.
 */
export default function ZoomPortal() {
  const ref = useRef(null);
  const rawReduce = useReducedMotion();
  const hydrated = useHydrated();
  const reduce = hydrated && rawReduce === true;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 30, mass: 0.4 });

  const scale = useTransform(smooth, (value) => 1 + Math.pow(clamp01(value), 2.4) * 14);
  const opacity = useTransform(smooth, [0.7, 1], [1, 0]);
  const blurPx = useTransform(smooth, [0.55, 1], [0, 7]);
  const filter = useTransform(blurPx, (value) => `blur(${value.toFixed(2)}px)`);
  const glowScale = useTransform(smooth, (value) => 1 + clamp01(value) * 0.7);
  const cueOpacity = useTransform(smooth, [0, 0.18], [1, 0]);

  if (reduce) {
    return (
      <section aria-label="Kartikeya at IRC 2025" className="relative px-5 py-28 md:px-12 md:py-36">
        <div className="flex justify-center">
          <PortalFrame />
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="runway runway--zoom" aria-label="Fly through into the arena">
      <div className="sticky-stage items-center">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 select-none whitespace-nowrap text-[17vw] font-medium uppercase leading-none tracking-[-0.05em] text-white/[0.045] -translate-x-1/2 -translate-y-1/2"
        >
          Automatons
        </p>

        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale }}
          className="pointer-events-none absolute left-1/2 top-1/2 size-[62vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/15 blur-[110px]"
        />

        <PortalFrame animated style={{ scale, opacity, filter }} />

        <motion.div
          aria-hidden="true"
          style={{ opacity: cueOpacity }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
        >
          <span className="t-eyebrow">Scroll to enter</span>
          <span className="relative block h-10 w-px overflow-hidden bg-white/15">
            <span className="scroll-cue absolute inset-0 block" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
