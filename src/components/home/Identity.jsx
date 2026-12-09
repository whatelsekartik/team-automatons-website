"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import Photo from "@/components/ui/Photo";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const STATEMENT =
  "We are Team Automatons, the robotics research and development team of Pimpri Chinchwad College of Engineering, Pune, India.";

const PILLARS = [
  {
    index: "01",
    title: "Run by undergraduates",
    text: "Our team is run by undergraduate students coming from different disciplines of Engineering.",
  },
  {
    index: "02",
    title: "Competing every year",
    text: "Our team participates in International Robotics Competition ABU ROBOCON and International Rover Challenge (IRC) annually.",
  },
  {
    index: "03",
    title: "Opening doors to robotics",
    text: "Apart from this we conduct various workshops for students to help them explore the field of robotics.",
  },
];

/** A single word whose opacity is driven by scroll position. */
function Word({ word, progress, index, total, reduce }) {
  const start = 0.05 + (index / total) * 0.7;
  const opacity = useTransform(progress, [start, start + 0.14], [0.16, 1]);
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

export default function Identity() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const words = STATEMENT.split(" ");

  return (
    <section id="identity" ref={ref} aria-labelledby="identity-title" className="relative px-5 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading index="01" eyebrow="Engineering identity" title="A student-run robotics R&D team." id="identity-title" />

        <p className="t-h2 mt-16 max-w-[26ch] text-balance text-white md:mt-24">
          {words.map((word, index) => (
            <Word
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              index={index}
              total={words.length}
              reduce={reduce}
            />
          ))}
        </p>

        <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12 md:gap-8">
          <Reveal className="glass-edge relative min-h-[460px] overflow-hidden rounded-[2.25rem] md:col-span-7 md:min-h-[600px]">
            <ParallaxMedia distance={7} className="absolute inset-0">
              <Photo
                src="/gallery/img3.jpg"
                alt="Team Automatons at ABU Robocon 2024"
                sizes="(min-width:768px) 58vw, 100vw"
                transform="w_1400"
              />
            </ParallaxMedia>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
            <div className="glass glass-strong glass-edge absolute inset-x-4 bottom-4 max-w-md rounded-[1.75rem] p-6 md:inset-x-6 md:bottom-6 md:p-7">
              <p className="t-eyebrow">Photograph · Robocon 2024</p>
              <p className="mt-4 text-lg leading-snug text-white">DD Robocon 2024: AIR 2nd</p>
            </div>
          </Reveal>

          <Stagger className="flex flex-col gap-6 md:col-span-5 md:pt-24" step={0.12}>
            {PILLARS.map((pillar, index) => (
              <StaggerItem key={pillar.index} className={index === 1 ? "md:ml-10" : index === 2 ? "md:ml-4" : undefined}>
                <article className="glass glass-edge rounded-[1.75rem] p-7 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-wider text-mist">{pillar.index}</span>
                    <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-ice/70 to-transparent" />
                  </div>
                  <h3 className="t-h3 mt-6 text-white">{pillar.title}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-silver/80">{pillar.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
