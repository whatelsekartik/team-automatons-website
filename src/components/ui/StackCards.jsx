"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-driven card stack (sticky pinning + cascading offsets).
 *
 * Cards stick at a progressively lower `top` so a sliver of each underlying
 * card stays visible (a fanned deck). As the next card slides over, the card
 * beneath recedes: it scales down and dims for a z-axis depth illusion. The
 * last card never recedes, and the whole deck scrolls away once settled.
 *
 * The depth effect is driven by a passive scroll listener + rAF, and only runs
 * while the stack is near the viewport. It is skipped for reduced motion and
 * short viewports (where the CSS disables stacking entirely).
 *
 * @param {{ cards: Array<{label: string, title: string, description: string}>, ariaLabel: string }} props
 */
export default function StackCards({ cards, ariaLabel }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shortViewport = window.matchMedia("(max-height: 700px)").matches;
    if (reduceMotion || shortViewport) return undefined;

    const cardEls = Array.from(container.querySelectorAll(".stack-card"));
    if (cardEls.length < 2) return undefined;

    let rafId = null;
    let ticking = false;

    function update() {
      ticking = false;
      const maxDistance = window.innerHeight * 0.6;
      cardEls.forEach((card, index) => {
        const inner = card.querySelector(".stack-card__inner");
        if (!inner) return;
        const next = cardEls[index + 1];
        if (!next) {
          inner.style.transform = "";
          inner.style.filter = "";
          return;
        }
        const distance = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, 1 - distance / maxDistance));
        const scale = 1 - progress * 0.06; // recedes to 0.94
        const brightness = 1 - progress * 0.25; // dims to 0.75
        inner.style.transform = `scale(${scale.toFixed(3)})`;
        inner.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(update);
      }
    }

    // Only listen while the stack is near the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", onScroll, { passive: true });
          update();
        } else {
          window.removeEventListener("scroll", onScroll);
        }
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(container);

    // Keep focused content reachable: centre the card that received focus.
    function onFocusIn(event) {
      const card = event.target.closest(".stack-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    container.addEventListener("focusin", onFocusIn);

    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      container.removeEventListener("focusin", onFocusIn);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className="stack-container" aria-label={ariaLabel}>
      {cards.map((card, index) => (
        <article
          key={`${card.label}-${index}`}
          className="stack-card"
          style={{ "--card-index": index }}
          aria-labelledby={`stack-card-${index}`}
        >
          <div className="stack-card__inner glass glass-edge glass-strong relative flex flex-col overflow-hidden rounded-[2.25rem] p-7 md:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-10 select-none text-[clamp(9rem,22vw,17rem)] font-medium leading-none tracking-[-0.07em] text-white/[0.045]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="relative flex items-center justify-between gap-6">
              <span className="t-eyebrow">{card.label}</span>
              <span className="font-mono text-xs tracking-wider text-mist">
                {String(index + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
              </span>
            </div>

            <h3 id={`stack-card-${index}`} className="t-h2 relative mt-8 text-balance text-white">
              {card.title}
            </h3>
            <p className="relative mt-6 max-w-2xl text-[1.05rem] leading-[1.75] text-silver/85">{card.description}</p>

            <div className="relative mt-auto pt-10">
              <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-ice/50 via-ice/15 to-transparent" />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
