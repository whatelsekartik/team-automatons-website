"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown } from "lucide-react";
import { CONTACT_LINK, NAV_ACTIVITIES, NAV_PRIMARY, NAV_SECONDARY, isActivePath } from "@/lib/site";
import { cn } from "@/lib/utils";
import MobileMenu from "@/components/nav/MobileMenu";

/** Sliding highlight shared by every nav item, so the active page glides between links. */
function ActivePill() {
  return (
    <motion.span
      layoutId="nav-active-pill"
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
      aria-hidden="true"
      className="absolute inset-0 -z-10 rounded-full bg-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_1px_rgba(255,255,255,0.07)]"
    />
  );
}

function NavItem({ item, active }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative isolate inline-flex h-9 items-center rounded-full px-3.5 text-[0.84rem] tracking-tight transition-colors duration-300",
        active ? "text-white" : "text-silver/70 hover:text-white",
      )}
    >
      {active && <ActivePill />}
      {item.label}
    </Link>
  );
}

/** Activities is a disclosure, not a link: it has no page of its own. */
function ActivitiesMenu({ pathname }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const active = isActivePath(pathname, "/activities");

  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        wrapRef.current?.querySelector("button")?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="activities-menu"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "relative isolate inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[0.84rem] tracking-tight transition-colors duration-300",
          active ? "text-white" : "text-silver/70 hover:text-white",
        )}
      >
        {active && <ActivePill />}
        {NAV_ACTIVITIES.label}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 transition-transform duration-500 ease-expo", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="activities-dropdown"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-full z-10 w-[300px] origin-top -translate-x-1/2 pt-3"
          >
            <div id="activities-menu" className="glass glass-edge glass-strong rounded-[1.6rem] p-2">
              <ul className="flex flex-col gap-1">
                {NAV_ACTIVITIES.items.map((sub) => (
                  <li key={sub.href}>
                    <Link
                      href={sub.href}
                      aria-current={isActivePath(pathname, sub.href) ? "page" : undefined}
                      className="flex flex-col gap-1 rounded-2xl px-4 py-3 transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06]"
                    >
                      <span className="text-sm text-white">{sub.label}</span>
                      <span className="t-meta">{sub.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SiteNav() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  useMotionValueEvent(scrollY, "change", (latest) => setCompact(latest > 72));

  // Close the mobile menu on navigation (adjusting state during render, not in an effect).
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const desktopItems = [
    NAV_PRIMARY[0],
    NAV_PRIMARY[1],
    NAV_PRIMARY[2],
    "activities",
    NAV_PRIMARY[3],
    NAV_SECONDARY[0],
    NAV_PRIMARY[4],
  ];

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-6 md:pt-5">
        <nav
          aria-label="Primary"
          className={cn(
            "glass glass-edge glass-strong pointer-events-auto flex w-full max-w-[1180px] items-center gap-2 rounded-full py-2 pl-2.5 pr-2 transition-[padding] duration-700 ease-expo",
            compact ? "md:py-1.5" : "md:py-2.5",
          )}
        >
          <Link
            href="/"
            aria-label="Team Automatons, home"
            className="flex shrink-0 items-center gap-3 rounded-full py-1 pl-1.5 pr-3"
          >
            <Image
              src="/logo.png"
              alt=""
              width={34}
              height={34}
              className="size-[34px] object-contain brightness-0 invert"
            />
            <span className="hidden text-[0.95rem] font-medium tracking-tight text-white sm:block">
              Team Automatons
            </span>
          </Link>

          <ul className="ml-auto hidden items-center gap-0.5 lg:flex">
            {desktopItems.map((item) =>
              item === "activities" ? (
                <li key="activities">
                  <ActivitiesMenu key={pathname} pathname={pathname} />
                </li>
              ) : (
                <li key={item.href}>
                  <NavItem item={item} active={isActivePath(pathname, item.href)} />
                </li>
              ),
            )}
          </ul>

          <Link
            href={CONTACT_LINK.href}
            className="btn btn-primary ml-2 hidden h-10 px-5 text-[0.84rem] lg:inline-flex"
          >
            {CONTACT_LINK.label}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="glass glass-pill ml-auto grid size-11 shrink-0 place-items-center lg:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span
                className={cn(
                  "absolute left-0 top-0 block h-px w-5 bg-white transition-all duration-500 ease-expo",
                  menuOpen && "top-1/2 -translate-y-1/2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1/2 block h-px w-5 -translate-y-1/2 bg-white transition-all duration-500 ease-expo",
                  menuOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 block h-px w-5 bg-white transition-all duration-500 ease-expo",
                  menuOpen && "bottom-1/2 translate-y-1/2 -rotate-45",
                )}
              />
            </span>
          </button>

          <motion.span
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="pointer-events-none absolute inset-x-10 -bottom-px hidden h-px origin-left bg-gradient-to-r from-transparent via-ice/70 to-transparent md:block"
          />
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </>
  );
}
