"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Mail } from "lucide-react";
import Photo from "@/components/ui/Photo";
import LinkedinIcon from "@/components/ui/LinkedinIcon";

function initialsOf(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/**
 * Glass profile panel. A subtle spring tilt follows the pointer on fine pointers,
 * social actions reveal on hover/focus (always visible on touch), and the
 * portrait falls back to initials when no photograph is available.
 */
export default function MemberCard({ name, role, companyRole, photo, email, linkedin }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const sx = useSpring(nx, { stiffness: 160, damping: 18, mass: 0.6 });
  const sy = useSpring(ny, { stiffness: 160, damping: 18, mass: 0.6 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);

  function onPointerMove(event) {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    nx.set(px - 0.5);
    ny.set(py - 0.5);
    ref.current.style.setProperty("--mx", `${px * rect.width}px`);
    ref.current.style.setProperty("--my", `${py * rect.height}px`);
  }

  function onPointerLeave() {
    nx.set(0);
    ny.set(0);
  }

  const emailIsWeb = typeof email === "string" && email.startsWith("http");
  const mailHref = email ? (emailIsWeb ? email : `mailto:${email}`) : null;

  return (
    <motion.article
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className="group glass glass-edge glass-sheen-hover h-full rounded-[1.9rem] p-2.5 will-change-transform"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-graphite">
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-mono text-5xl tracking-[0.1em] text-white/15"
        >
          {initialsOf(name)}
        </div>
        <Photo
          src={photo}
          alt={`Portrait of ${name}`}
          fallback={null}
          sizes="(min-width:1280px) 380px, (min-width:640px) 45vw, 90vw"
          transform="w_700"
          position="center top"
          imgClassName="group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent"
        />

        {(mailHref || linkedin) && (
          <div className="reveal-on-hover absolute right-3 top-3 z-10 flex gap-2">
            {mailHref && (
              <a
                href={mailHref}
                aria-label={`Email ${name}`}
                {...(emailIsWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass glass-pill grid size-10 place-items-center text-white transition-transform duration-500 ease-expo hover:scale-110"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on LinkedIn (opens in a new tab)`}
                className="glass glass-pill grid size-10 place-items-center text-white transition-transform duration-500 ease-expo hover:scale-110"
              >
                <LinkedinIcon className="size-4" />
              </a>
            )}
          </div>
        )}

        <div className="absolute inset-x-3 bottom-3 z-10">
          <div className="glass glass-strong rounded-[1.25rem] px-4 py-3.5">
            <h4 className="text-[1.02rem] font-medium tracking-tight text-white">{name}</h4>
            {role && <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ice/90">{role}</p>}
            {companyRole && companyRole.trim() && (
              <p className="mt-1.5 text-xs text-mist">{companyRole.trim()}</p>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
