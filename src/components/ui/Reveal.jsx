"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Entrance reveal. By default it plays when scrolled into view. Use `immediate`
 * for content inside a clipping mask (overflow hidden), where IntersectionObserver
 * would never see the translated text as visible.
 */
export function Reveal({
  as = "div",
  children,
  delay = 0,
  y = 32,
  blur = false,
  amount = 0.2,
  immediate = false,
  className,
  ...rest
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;
  const hidden = {
    opacity: 0,
    y: reduce ? 0 : y,
    filter: blur && !reduce ? "blur(12px)" : "blur(0px)",
  };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  const trigger = immediate
    ? { initial: hidden, animate: shown }
    : { initial: hidden, whileInView: shown, viewport: { once: true, amount } };

  return (
    <Tag {...trigger} transition={{ duration: 1.1, delay, ease: EASE }} className={className} {...rest}>
      {children}
    </Tag>
  );
}

/** Container that staggers its StaggerItem children on scroll-in. */
export function Stagger({ as = "div", children, className, delay = 0, step = 0.08, amount = 0.15 }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : step, delayChildren: delay } },
      }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ as = "div", children, className }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 28 },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
      }}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
