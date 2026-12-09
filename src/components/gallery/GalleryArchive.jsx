"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { getCloudinaryUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

const ASPECTS = ["aspect-[4/5]", "aspect-[4/3]", "aspect-square", "aspect-[3/4]", "aspect-[5/4]"];
const EASE = [0.16, 1, 0.3, 1];

function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const item = items[index];
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const swipeStart = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") onNext();
      else if (event.key === "ArrowLeft") onPrev();
      else if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll("button"));
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [onClose, onNext, onPrev]);

  // Warm the neighbouring frames so arrow navigation feels instant.
  useEffect(() => {
    [items[index - 1], items[index + 1]].forEach((neighbour) => {
      if (neighbour?.src) {
        const preload = new window.Image();
        preload.src = getCloudinaryUrl(neighbour.src, "w_1800");
      }
    });
  }, [index, items]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph viewer: ${item.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[80] flex flex-col bg-obsidian/92 backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between gap-4 px-5 pt-5 md:px-10">
        <span className="t-meta">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="glass glass-pill grid size-11 place-items-center text-white"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 md:px-16"
        onPointerDown={(event) => {
          swipeStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeStart.current === null) return;
          const delta = event.clientX - swipeStart.current;
          swipeStart.current = null;
          if (delta > 60) onPrev();
          else if (delta < -60) onNext();
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative h-[58vh] w-full md:h-[68vh]"
          >
            <Photo src={item.src} alt={item.title} fit="contain" transform="w_1800" sizes="100vw" priority />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mx-auto mb-6 w-full max-w-4xl px-4">
        <div className="glass glass-strong glass-edge flex items-center gap-4 rounded-[1.75rem] p-4 md:p-5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photograph"
            className="glass glass-pill grid size-11 shrink-0 place-items-center text-white"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-base text-white md:text-lg">{item.title}</p>
            {item.description && <p className="mt-1 line-clamp-2 text-sm text-silver/75">{item.description}</p>}
            <p className="t-meta mt-2">
              {item.category} · {item.year}
            </p>
          </div>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="glass glass-pill grid size-11 shrink-0 place-items-center text-white"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function GalleryArchive({ items, categories, years }) {
  const [category, setCategory] = useState("All");
  const [year, setYear] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = useMemo(
    () =>
      items.filter(
        (item) => (category === "All" || item.category === category) && (year === "All" || item.year === year),
      ),
    [items, category, year],
  );

  const closeViewer = () => setOpenIndex(null);
  const prevViewer = () => setOpenIndex((value) => (value === null ? null : (value - 1 + filtered.length) % filtered.length));
  const nextViewer = () => setOpenIndex((value) => (value === null ? null : (value + 1) % filtered.length));

  const chipClass = (active) =>
    cn(
      "shrink-0 rounded-full px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] transition-colors duration-300",
      active ? "bg-ice text-obsidian" : "text-silver/75 ring-1 ring-white/10 hover:text-white hover:ring-white/25",
    );

  return (
    <div>
      <div className="glass glass-edge glass-strong sticky top-24 z-30 rounded-[1.75rem] p-4 md:p-5">
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Filter by competition" className="no-scrollbar flex gap-2 overflow-x-auto">
            {["All", ...categories].map((label) => (
              <button
                key={label}
                type="button"
                aria-pressed={category === label}
                onClick={() => setCategory(label)}
                className={chipClass(category === label)}
              >
                {label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Filter by year" className="no-scrollbar flex gap-2 overflow-x-auto">
            {["All", ...years].map((label) => (
              <button
                key={label}
                type="button"
                aria-pressed={year === label}
                onClick={() => setYear(label)}
                className={chipClass(year === label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="t-meta mt-4" aria-live="polite">
          Showing {filtered.length} of {items.length} photographs
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="glass glass-edge mt-12 rounded-[2rem] p-12 text-center">
          <p className="t-h3 text-white">No photographs match these filters.</p>
          <p className="t-lede mt-3 text-[1rem]">Try a different competition or year.</p>
        </div>
      ) : (
        <ul className="mt-10 columns-1 gap-5 sm:columns-2 xl:columns-3 [column-fill:balance]">
          {filtered.map((item, index) => (
            <li key={item.id} className="mb-5 break-inside-avoid">
              <Reveal amount={0.08} y={24}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Open photograph: ${item.title}${item.year !== "Undated" ? `, ${item.year}` : ""}`}
                  className="group relative block w-full overflow-hidden rounded-[1.75rem] bg-graphite text-left ring-1 ring-white/10 transition-shadow duration-700 ease-expo hover:shadow-[0_40px_80px_-40px_rgba(98,228,255,0.35)] hover:ring-white/25"
                >
                  <div className={cn("relative overflow-hidden", ASPECTS[index % ASPECTS.length])}>
                    <Photo
                      src={item.src}
                      alt=""
                      sizes="(min-width:1280px) 26vw, (min-width:640px) 45vw, 92vw"
                      transform="w_900"
                      imgClassName="group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100"
                    />
                    <div className="absolute inset-x-4 bottom-4 translate-y-1 transition-transform duration-700 ease-expo group-hover:translate-y-0">
                      <p className="text-sm font-medium leading-snug text-white">{item.title}</p>
                      <p className="t-meta mt-1.5 text-[0.68rem]">
                        {item.category} · {item.year}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      <AnimatePresence>
        {openIndex !== null && filtered[openIndex] && (
          <Lightbox
            key="lightbox"
            items={filtered}
            index={openIndex}
            onClose={closeViewer}
            onPrev={prevViewer}
            onNext={nextViewer}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
