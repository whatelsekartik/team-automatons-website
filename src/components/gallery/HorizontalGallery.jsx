"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Photo from "@/components/ui/Photo";
import { useHydrated, useMediaQuery } from "@/lib/useMediaQuery";

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function GalleryCard({ item, priority = false }) {
  return (
    <figure className="h-card glass glass-edge flex flex-col rounded-[1.9rem] p-3 md:p-4">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.4rem] bg-graphite">
        <Photo
          src={item.src}
          alt={item.title}
          priority={priority}
          sizes="(min-width:1024px) 600px, 80vw"
          transform="w_1000"
        />
      </div>
      <figcaption className="px-2 pb-2 pt-5 md:px-3">
        <div className="flex items-center justify-between gap-4">
          <span className="t-eyebrow">{item.category}</span>
          <span className="t-meta">{item.year}</span>
        </div>
        <h3 className="t-h3 mt-3 text-balance text-white">{item.title}</h3>
        {item.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-silver/75">{item.description}</p>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * Desktop runway (spec Section 2): vertical scrolling translates the track
 * sideways. Progress is spring-smoothed for inertia; the track width is
 * measured with a ResizeObserver so the travel distance is exact at any size.
 */
function DesktopTrack({ items }) {
  const runwayRef = useRef(null);
  const trackRef = useRef(null);
  const maxTravelRef = useRef(0);
  const x = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: runwayRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 });
  const barScale = useTransform(smooth, (value) => clamp01(value));

  useMotionValueEvent(smooth, "change", (value) => {
    x.set(-clamp01(value) * maxTravelRef.current);
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    function measure() {
      maxTravelRef.current = Math.max(0, track.scrollWidth - window.innerWidth);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={runwayRef} className="runway runway--horizontal" aria-label="Featured photographs, horizontal gallery">
      <div className="sticky-stage gap-8 pt-24">
        <div className="flex items-end justify-between gap-6 px-[8vw]">
          <div>
            <p className="t-eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-10 bg-ice/60" />
              Gallery · Featured frames
            </p>
            <h2 className="t-h2 mt-5 text-white">The archive, sideways.</h2>
          </div>
          <p className="t-meta hidden md:block">Keep scrolling — the gallery moves sideways</p>
        </div>

        <motion.div ref={trackRef} className="horiz-track" style={{ x }}>
          {items.map((item, index) => (
            <GalleryCard key={item.id} item={item} priority={index < 3} />
          ))}
        </motion.div>

        <div className="mx-[8vw] h-px bg-white/10" aria-hidden="true">
          <motion.div
            style={{ scaleX: barScale }}
            className="h-full origin-left bg-gradient-to-r from-ice to-cyan shadow-[0_0_12px_rgba(98,228,255,0.55)]"
          />
        </div>
      </div>
    </section>
  );
}

/** Mobile / reduced-motion fallback (spec §5): native snap-scrolling row. */
function NativeTrack({ items }) {
  return (
    <section aria-label="Featured photographs" className="py-4">
      <div className="px-5 md:px-12">
        <p className="t-eyebrow flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-10 bg-ice/60" />
          Gallery · Featured frames
        </p>
        <div className="mt-6 flex items-end justify-between gap-6">
          <h2 className="t-h2 text-white">The archive, sideways.</h2>
          <p className="t-meta hidden sm:block">Swipe sideways</p>
        </div>
      </div>
      <div className="horiz-native mt-8" role="region" aria-label="Featured photographs, scroll horizontally">
        {items.map((item, index) => (
          <GalleryCard key={item.id} item={item} priority={index < 2} />
        ))}
      </div>
    </section>
  );
}

export default function HorizontalGallery({ items }) {
  const smallScreen = useMediaQuery("(max-width: 767px)");
  const rawReduce = useReducedMotion();
  const hydrated = useHydrated();
  const reduce = hydrated && rawReduce === true;

  if (smallScreen || reduce) return <NativeTrack items={items} />;
  return <DesktopTrack items={items} />;
}
