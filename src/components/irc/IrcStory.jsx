"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Flag, Microscope, Search, Wrench } from "lucide-react";
import { ircMissions } from "@/data/irc";
import Photo from "@/components/ui/Photo";
import { cn } from "@/lib/utils";

const ICONS = { ABEx: Microscope, "R&DO": Search, "ID&MO": Wrench, PIMA: Flag };
const EASE = [0.16, 1, 0.3, 1];

/**
 * Mission narrative. On large screens a sticky visual swaps to match the mission
 * currently crossing the middle of the viewport (no scroll hijacking). On small
 * screens each mission carries its own photograph.
 */
export default function IrcStory() {
  const [active, setActive] = useState(0);
  const chapterRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    chapterRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const mission = ircMissions[active];
  const Icon = ICONS[mission.id] ?? Flag;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-32">
          <div className="glass glass-edge relative aspect-[4/5] overflow-hidden rounded-[2.25rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mission.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                <Photo src={mission.image} alt={`${mission.title}: ${mission.subtitle}`} sizes="40vw" transform="w_1000" />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
            <div className="glass glass-strong glass-edge absolute inset-x-5 bottom-5 rounded-[1.5rem] p-5">
              <div className="flex items-center justify-between">
                <span className="t-eyebrow">Chapter {String(active + 1).padStart(2, "0")} / {String(ircMissions.length).padStart(2, "0")}</span>
                <Icon aria-hidden="true" className="size-5 text-ice" strokeWidth={1.5} />
              </div>
              <div className="mt-4 flex gap-2" aria-hidden="true">
                {ircMissions.map((item, index) => (
                  <span
                    key={item.id}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors duration-700",
                      index <= active ? "bg-gradient-to-r from-ice to-cyan" : "bg-white/15",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        {ircMissions.map((item, index) => (
          <section
            key={item.id}
            data-index={index}
            ref={(node) => {
              chapterRefs.current[index] = node;
            }}
            aria-labelledby={`mission-${index}`}
            className="flex min-h-[70vh] flex-col justify-center py-10 lg:min-h-[78vh]"
          >
            <div className="glass glass-edge rounded-[2.25rem] p-7 md:p-12">
              <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-[1.5rem] lg:hidden">
                <Photo src={item.image} alt={`${item.title}: ${item.subtitle}`} sizes="100vw" transform="w_900" />
              </div>
              <p className="t-eyebrow">
                Mission {String(index + 1).padStart(2, "0")} · {item.id}
              </p>
              <h3 id={`mission-${index}`} className="t-h2 mt-5 text-balance text-white">
                {item.subtitle}
              </h3>
              <p className="mt-8 text-[1.02rem] leading-[1.8] text-silver/85">{item.description}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
