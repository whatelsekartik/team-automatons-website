"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { CONTACT_LINK, NAV_ACTIVITIES, NAV_PRIMARY, NAV_SECONDARY, isActivePath } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Full-screen glass menu for small screens. Primary routes are large display
 * links; secondary routes sit below. Focus is trapped while open, Escape closes,
 * and page scroll is locked.
 */
export default function MobileMenu({ open, onClose, pathname }) {
  const panelRef = useRef(null);
  const reduce = useReducedMotion();
  const [activitiesOpen, setActivitiesOpen] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);

  // Reset the disclosure whenever the menu closes (adjusting state during render, not in an effect).
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) setActivitiesOpen(false);
  }

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(panelRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? []);
    focusables()[0]?.focus({ preventScroll: true });

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panelRef.current?.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-obsidian/85 backdrop-blur-2xl lg:hidden"
        >
          <div className="mx-auto flex min-h-full max-w-xl flex-col px-6 pb-12 pt-28">
            <p className="t-eyebrow">Navigate</p>

            <nav aria-label="Primary mobile" className="mt-6">
              <ul>
                {NAV_PRIMARY.map((item, index) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + index * 0.05, duration: 0.8, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-center justify-between border-b border-white/[0.08] py-4"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-mist">0{index + 1}</span>
                          <span
                            className={cn(
                              "text-[2.1rem] leading-none tracking-[-0.045em] transition-colors",
                              active ? "text-ice" : "text-white group-hover:text-ice",
                            )}
                          >
                            {item.label}
                          </span>
                        </span>
                        <span className="t-meta hidden sm:block">{item.note}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-10">
              <p className="t-eyebrow text-mist">More</p>
              <ul className="mt-4 grid gap-3">
                <li>
                  <button
                    type="button"
                    aria-expanded={activitiesOpen}
                    aria-controls="mobile-activities"
                    onClick={() => setActivitiesOpen((value) => !value)}
                    className="glass glass-pill flex w-full items-center justify-between px-6 py-4 text-left text-[0.98rem] text-white"
                  >
                    {NAV_ACTIVITIES.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("size-4 transition-transform duration-500 ease-expo", activitiesOpen && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {activitiesOpen && (
                      <motion.ul
                        id="mobile-activities"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden pl-3"
                      >
                        {NAV_ACTIVITIES.items.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={onClose}
                              aria-current={isActivePath(pathname, sub.href) ? "page" : undefined}
                              className="flex flex-col gap-1 rounded-2xl px-5 py-3 hover:bg-white/[0.05]"
                            >
                              <span className="text-white">{sub.label}</span>
                              <span className="t-meta">{sub.note}</span>
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
                {NAV_SECONDARY.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                      className="glass glass-pill flex items-center justify-between px-6 py-4 text-[0.98rem] text-white"
                    >
                      {item.label}
                      <span className="t-meta hidden sm:block">{item.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href={CONTACT_LINK.href} onClick={onClose} className="btn btn-primary mt-10 h-14 w-full text-base">
              {CONTACT_LINK.label}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
