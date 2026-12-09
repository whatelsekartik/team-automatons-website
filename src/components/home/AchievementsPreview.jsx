"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { achievementEntries, RANKS } from "@/lib/derive";
import { cn } from "@/lib/utils";

const ENTRIES = achievementEntries();

export default function AchievementsPreview() {
  const [active, setActive] = useState(0);
  const railRef = useRef(null);
  const tabRefs = useRef([]);
  const entry = ENTRIES[active];
  const rank = RANKS[entry.title];

  function select(index) {
    setActive(index);
    const tab = tabRefs.current[index];
    const rail = railRef.current;
    if (tab && rail) {
      rail.scrollTo({ left: tab.offsetLeft - rail.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
    }
  }

  function onTabKeyDown(event, index) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = Math.min(ENTRIES.length - 1, Math.max(0, index + (event.key === "ArrowRight" ? 1 : -1)));
      select(next);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative overflow-hidden px-5 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="04" eyebrow="Achievements · 2015 – 2026" title="Results, season by season." id="achievements-title" />
          <Reveal delay={0.2}>
            <Link href="/achievement" className="btn btn-glass">
              View the full archive
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-16">
          <div
            ref={railRef}
            role="tablist"
            aria-label="Select an achievement"
            className="no-scrollbar relative flex gap-2 overflow-x-auto pb-2 mask-x"
          >
            {ENTRIES.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.key}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`achv-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="achievement-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={cn(
                    "relative isolate shrink-0 rounded-full px-5 py-2.5 font-mono text-[0.78rem] tracking-[0.12em] transition-colors duration-500",
                    selected ? "text-obsidian" : "text-silver/70 ring-1 ring-white/10 hover:text-white hover:ring-white/25",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="achv-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[#f2f9ff] to-[#9fdcf7]"
                    />
                  )}
                  {item.year} · {item.title.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div id="achievement-panel" role="tabpanel" aria-labelledby={`achv-tab-${active}`} className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={entry.key}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6 lg:grid-cols-12 lg:gap-8"
            >
              <div className="glass glass-edge relative aspect-[4/3] overflow-hidden rounded-[2.25rem] lg:col-span-7 lg:aspect-[16/11]">
                <Photo src={entry.image} alt={`${entry.title} photograph`} sizes="(min-width:1024px) 58vw, 100vw" transform="w_1200" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                <span className="glass glass-pill t-meta absolute left-5 top-5 px-4 py-2 text-white">{entry.title}</span>
              </div>

              <div className="glass glass-strong glass-edge flex flex-col justify-between rounded-[2.25rem] p-8 md:p-10 lg:col-span-5">
                <div>
                  <p className="t-eyebrow">{entry.year} season</p>
                  <p className="mt-6 flex items-baseline gap-2 font-medium tracking-[-0.06em] text-white">
                    {rank && /^\d+$/.test(rank.value) ? (
                      <>
                        <span className="text-[clamp(6rem,14vw,11rem)] leading-[0.8]">{rank.value}</span>
                        <span className="text-[clamp(2rem,4vw,3.25rem)] leading-none text-ice">{rank.suffix}</span>
                      </>
                    ) : (
                      <span className="text-[clamp(2.5rem,5vw,4rem)] leading-none">{rank?.value}</span>
                    )}
                  </p>
                  <p className="t-meta mt-4 uppercase tracking-[0.18em] text-ice/80">{rank?.kind}</p>
                </div>

                <div className="mt-10">
                  <div className="text-[1rem] leading-relaxed text-silver/85">{entry.description}</div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {entry.videoLink && (
                      <a href={entry.videoLink} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                        <Play aria-hidden="true" className="size-4" />
                        Watch video
                      </a>
                    )}
                    <Link href="/achievement" className="btn btn-glass">
                      Full archive
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
