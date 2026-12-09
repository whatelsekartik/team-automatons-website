"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { INTRO_VIDEO_URL } from "@/lib/cloudinary";

const STORAGE_KEY = "hasSeenIntro";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

/** Show the film only to first-time visitors who have not opted out via reduced motion. */
function getShouldShow() {
  try {
    if (localStorage.getItem(STORAGE_KEY) === "true") return false;
  } catch {
    /* storage unavailable: fall through and show the intro */
  }
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * First-visit intro film (existing behaviour, kept): plays muted once, can be
 * skipped with the button or Escape, and never plays again after it ends.
 * Server render never includes it, so the page is never blocked by the video.
 */
export default function SiteIntro() {
  const shouldShow = useSyncExternalStore(subscribe, getShouldShow, () => false);
  const [dismissed, setDismissed] = useState(false);
  const open = shouldShow && !dismissed;

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* storage unavailable: the intro shows again on the next visit */
    }
    setDismissed(true);
  }

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(event) {
      if (event.key === "Escape") dismiss();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Team Automatons introduction film"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-obsidian"
    >
      <video
        src={INTRO_VIDEO_URL}
        className="h-full w-full object-contain md:object-cover"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={dismiss}
        onError={dismiss}
      />
      <button
        type="button"
        onClick={dismiss}
        className="glass glass-pill absolute right-5 top-5 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-silver transition-colors hover:text-white md:right-8 md:top-8"
      >
        Skip
      </button>
    </div>
  );
}
