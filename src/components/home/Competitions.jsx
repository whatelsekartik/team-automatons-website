"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    id: "robocon",
    href: "/robocon",
    index: "01",
    kicker: "ABU Robocon · 2026",
    title: "ABU Robocon",
    theme: "Kung Fu Quest",
    meta: "Hong Kong, China",
    description:
      "The Asia-Pacific Broadcasting Union's college robot contest. Each year teams design robots for a new theme and complete its tasks within a time limit.",
    image: "/achievements/robocon-2026.jpg",
    imageAlt: "Team Automatons robot for ABU Robocon 2026, Kung Fu Quest",
  },
  {
    id: "irc",
    href: "/irc",
    index: "02",
    kicker: "International Rover Challenge · 2026",
    title: "International Rover Challenge",
    theme: "Kartikeya 2.0",
    meta: "Udupi, Karnataka · Jan 28 – Feb 2, 2026",
    description:
      "A space robotics engineering competition. Teams conceptualise, build and operate an astronaut-assistive rover through missions staged in Mars-simulated conditions.",
    image: "/irc/IRC 25 Day2 [DoPy] 4.jpg",
    imageAlt: "Team Automatons rover at the International Rover Challenge 2025",
  },
];

function PillarCard({ pillar, className }) {
  const ref = useRef(null);

  function onPointerMove(event) {
    if (!ref.current || event.pointerType !== "mouse") return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <Reveal className={className}>
      <Link
        ref={ref}
        href={pillar.href}
        onPointerMove={onPointerMove}
        aria-label={`${pillar.title}: explore the ${pillar.id === "robocon" ? "Robocon" : "IRC"} page`}
        className="group glass glass-edge glass-sheen-hover relative block overflow-hidden rounded-[2.5rem] md:h-[min(80vh,780px)]"
      >
        {/* Photo: visible as its own block on mobile, full-bleed on desktop */}
        <div className="relative aspect-[4/3] overflow-hidden md:absolute md:inset-0 md:aspect-auto">
          <ParallaxMedia distance={6} className="absolute inset-0">
            <Photo
              src={pillar.image}
              alt=""
              sizes="(min-width:768px) 50vw, 100vw"
              transform="w_1400"
              imgClassName="group-hover:scale-[1.04]"
            />
          </ParallaxMedia>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent md:from-obsidian md:via-obsidian/30 md:to-transparent"
          />
        </div>

        <div className="relative -mt-5 px-3 pb-3 md:absolute md:inset-x-5 md:bottom-5 md:mt-0 md:p-0">
          <div className="glass glass-strong glass-edge rounded-[2rem] p-5 md:p-9">
            <div className="flex items-start justify-between gap-6">
              <span className="t-eyebrow">
                {pillar.index} · {pillar.kicker}
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.08] ring-1 ring-white/15 transition-transform duration-700 ease-expo group-hover:rotate-45">
                <ArrowUpRight aria-hidden="true" className="size-5 text-white" />
              </span>
            </div>
            <h3 className="t-h2 mt-5 text-balance text-white md:mt-6">{pillar.title}</h3>
            <p className="mt-3 font-mono text-sm text-ice md:mt-4">
              {pillar.theme} <span className="text-mist">· {pillar.meta}</span>
            </p>
            <p className="mt-4 hidden max-w-lg text-[0.95rem] leading-relaxed text-silver/80 md:mt-5 md:block md:text-[1rem]">
              {pillar.description}
            </p>
            <span className="t-meta mt-5 inline-flex items-center gap-2 text-white md:mt-6">
              {pillar.id === "robocon" ? "Explore the Robocon story" : "Explore the IRC mission story"}
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Competitions() {
  return (
    <section id="competitions" aria-labelledby="competitions-title" className="relative px-5 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading index="02" eyebrow="Competition showcase" title="Two arenas. One team." id="competitions-title">
          Our two flagship competitions shape how we design, test and document every robot we build.
        </SectionHeading>

        <div className="mt-20 grid gap-6 md:grid-cols-12 md:gap-8">
          <PillarCard pillar={PILLARS[0]} className={cn("md:col-span-7")} />
          <PillarCard pillar={PILLARS[1]} className="md:col-span-5 md:mt-40" />
        </div>
      </div>
    </section>
  );
}
