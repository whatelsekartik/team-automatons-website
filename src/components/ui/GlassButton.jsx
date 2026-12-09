"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Glass CTA with a gentle magnetic pull toward the pointer (fine pointers only).
 * Anchors (#hash) and external URLs render as plain anchors.
 */
export default function GlassButton({
  href,
  children,
  variant = "glass",
  showArrow = true,
  className,
  ...rest
}) {
  const wrapRef = useRef(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 });

  function onPointerMove(event) {
    if (reduce || event.pointerType !== "mouse" || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    mx.set((event.clientX - (rect.left + rect.width / 2)) * 0.16);
    my.set((event.clientY - (rect.top + rect.height / 2)) * 0.22);
  }

  function onPointerLeave() {
    mx.set(0);
    my.set(0);
  }

  const isExternal = /^(https?:|mailto:|tel:)/.test(href ?? "");
  const classes = cn(
    "btn group relative isolate",
    variant === "primary" ? "btn-primary" : "btn-glass",
    className,
  );
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="relative z-10 size-4 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  return (
    <motion.span
      ref={wrapRef}
      style={reduce ? undefined : { x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="inline-flex"
    >
      {isExternal ? (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...rest}
        >
          {content}
        </a>
      ) : (
        <Link href={href} className={classes} {...rest}>
          {content}
        </Link>
      )}
    </motion.span>
  );
}
