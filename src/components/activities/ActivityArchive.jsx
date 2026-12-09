"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** Image set that cycles while on screen (paused on hover/focus, off for reduced motion). */
function Slides({ images, alt }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const count = images.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (count < 2 || paused || !visible || reduce) return undefined;
    const timer = setInterval(() => setIndex((value) => (value + 1) % count), 5200);
    return () => clearInterval(timer);
  }, [count, paused, visible, reduce]);

  if (count === 0) {
    return <Photo src="" alt={alt} fallbackLabel="Photograph not available for this entry" />;
  }

  const current = Math.min(index, count - 1);

  return (
    <div
      ref={ref}
      className="group relative h-full w-full"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={images[current]}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Photo
            src={images[current]}
            alt={`${alt}, photograph ${current + 1} of ${count}`}
            sizes="(min-width:1024px) 58vw, 100vw"
            transform="w_1200"
          />
        </motion.div>
      </AnimatePresence>

      {count > 1 && (
        <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-3">
          <div className="glass glass-pill flex items-center gap-1.5 px-3 py-2.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show photograph ${i + 1}`}
                aria-current={i === current}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === current ? "w-6 bg-ice" : "w-1.5 bg-white/40 hover:bg-white/70",
                )}
              />
            ))}
          </div>
          <div className="glass glass-pill flex items-center gap-1 p-1">
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => setIndex((value) => (value - 1 + count) % count)}
              className="grid size-9 place-items-center rounded-full text-white hover:bg-white/10"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => setIndex((value) => (value + 1) % count)}
              className="grid size-9 place-items-center rounded-full text-white hover:bg-white/10"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ActivityBlock({ code, item, images, reverse }) {
  return (
    <Reveal as="article" amount={0.15} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={cn("glass glass-edge relative aspect-[4/3] overflow-hidden rounded-[2.25rem] lg:col-span-7", reverse && "lg:order-2")}>
        <Slides images={images} alt={item.subtitle || item.title || code} />
      </div>
      <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
        <div className="glass glass-strong glass-edge rounded-[2rem] p-7 md:p-10">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tracking-wider text-mist">{code}</span>
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-ice/70 to-transparent" />
            <span className="t-eyebrow">{item.id}</span>
          </div>
          <h3 className="t-h3 mt-6 text-balance text-white">{item.subtitle || item.title}</h3>
          <p className="mt-6 text-[1rem] leading-[1.75] text-silver/80">{item.description}</p>
        </div>
      </div>
    </Reveal>
  );
}

/** Exhibitions and workshops rendered as an alternating, numbered editorial archive. */
export default function ActivityArchive({ exhibitions, workshops }) {
  return (
    <div className="space-y-32 md:space-y-44">
      <div id="exhibitions" className="scroll-mt-32">
        <div className="mb-16 flex items-end justify-between gap-6 border-b border-white/10 pb-6">
          <h2 className="t-h2 text-white">Exhibitions</h2>
          <span className="t-meta">{String(exhibitions.length).padStart(2, "0")} entries</span>
        </div>
        <div className="space-y-28 md:space-y-36">
          {exhibitions.map((item, index) => (
            <ActivityBlock
              key={item.id}
              code={`EX.${String(index + 1).padStart(2, "0")}`}
              item={item}
              images={item.images ?? []}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>

      <div id="workshops" className="scroll-mt-32">
        <div className="mb-16 flex items-end justify-between gap-6 border-b border-white/10 pb-6">
          <h2 className="t-h2 text-white">Workshops</h2>
          <span className="t-meta">{String(workshops.length).padStart(2, "0")} entries</span>
        </div>
        <div className="space-y-28 md:space-y-36">
          {workshops.map((item, index) => (
            <ActivityBlock
              key={item.id}
              code={`WS.${String(index + 1).padStart(2, "0")}`}
              item={item}
              images={item.image && item.image.trim() ? [item.image] : []}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
