"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import Photo from "@/components/ui/Photo";
import { cn } from "@/lib/utils";

// three.js is code-split out of the initial bundle and never runs on the server.
const RoverViewer = dynamic(() => import("@/components/three/RoverViewer"), {
  ssr: false,
  loading: () => null,
});

class RoverBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// Capability is evaluated once on the client (WebGL probe), then cached.
let capabilityCache = null;
function readCapability() {
  if (capabilityCache === null) {
    capabilityCache = supportsWebGL();
  }
  return capabilityCache;
}
// Soft vignette so the rectangular poster photograph melts into the atmosphere.
const POSTER_MASK = "radial-gradient(ellipse 68% 62% at 50% 50%, #000 56%, transparent 100%)";
const serverCapability = () => false;
const noopSubscribe = () => () => {};

function Annotations({ items }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {items.map((item, index) => {
        const left = item.side === "left";
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 + index * 0.18, duration: 1 }}
            className="absolute"
            style={{ left: item.x, top: item.y }}
          >
            <span className="relative block size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_0_5px_rgba(98,228,255,0.14),0_0_18px_rgba(98,228,255,0.9)]" />
            <span
              className={cn(
                "glass glass-pill absolute top-0 flex -translate-y-1/2 flex-col whitespace-nowrap px-4 py-2",
                left ? "right-5 items-end text-right" : "left-5",
              )}
            >
              <span className="text-[0.8rem] leading-tight text-white">{item.label}</span>
              <span className="t-meta text-[0.66rem] leading-tight">{item.sub}</span>
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * Rover showcase. The interactive 3D model is mounted when WebGL is available
 * and the stage is near the viewport, and unmounts when scrolled away. A static
 * poster is used only as a no-WebGL / load-failure fallback.
 */
export default function RoverStage({
  poster,
  posterAlt,
  annotations = [],
  className,
  priority = false,
  scrollTracking = true,
}) {
  const ref = useRef(null);
  const scrollProgressRef = useRef(0);
  const [inView, setInView] = useState(true);
  const capable = useSyncExternalStore(noopSubscribe, readCapability, serverCapability);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "320px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!scrollTracking) return undefined;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      // 0 at page top, 1 after scrolling ~75% of a viewport through the hero.
      const progress = Math.min(1, Math.max(0, window.scrollY / (vh * 0.75)));
      scrollProgressRef.current = progress;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [scrollTracking]);

  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);

  // Keep the canvas mounted once capable (unmounting on scroll can trigger
  // context-loss and a sticky failed state, leaving only the poster).
  const mountCanvas = capable && !failed;
  const showPoster = !capable || failed;

  return (
    <div ref={ref} className={cn("relative isolate overflow-hidden", className)}>
      {showPoster && (
        <div
          className="absolute inset-0"
          style={{ maskImage: POSTER_MASK, WebkitMaskImage: POSTER_MASK }}
        >
          <Photo
            src={poster}
            alt={posterAlt}
            priority={priority}
            fit="contain"
            sizes="(min-width:1024px) 55vw, 100vw"
            transform="w_1400"
            fallbackLabel="Rover image unavailable"
          />
        </div>
      )}

      {mountCanvas && (
        <RoverBoundary onError={onError}>
          <RoverViewer onReady={onReady} onError={onError} scrollProgressRef={scrollProgressRef} />
        </RoverBoundary>
      )}

      {annotations.length > 0 && <Annotations items={annotations} />}
    </div>
  );
}
