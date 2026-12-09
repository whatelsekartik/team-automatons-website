"use client";

import { useSyncExternalStore } from "react";

const subscribeCache = new Map();

function getSubscribe(query) {
  let subscribe = subscribeCache.get(query);
  if (!subscribe) {
    subscribe = (onStoreChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    };
    subscribeCache.set(query, subscribe);
  }
  return subscribe;
}

/** SSR-safe boolean media query. Server snapshot is false, so the client swaps in after hydration. */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    getSubscribe(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export default useMediaQuery;

const noopSubscribe = () => () => {};

/**
 * False during SSR and the hydration render, true afterwards. Use it to gate
 * render branches that depend on client-only signals (e.g. reduced motion)
 * so server and first client render always match.
 */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
