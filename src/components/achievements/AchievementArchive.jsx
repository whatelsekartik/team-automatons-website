"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { achievementEntries, RANKS } from "@/lib/derive";
import { cn } from "@/lib/utils";

const ENTRIES = achievementEntries();
const YEARS = [...new Set(ENTRIES.map((entry) => entry.year))];

/** Season index that tracks the visible year, plus a timeline of achievement cards. */
export default function AchievementArchive() {
  const [activeYear, setActiveYear] = useState(YEARS[0]);
  const entryRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveYear(entry.target.dataset.year);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    entryRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const firstOfYear = new Set();

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <aside className="lg:col-span-3">
        <nav aria-label="Seasons" className="glass glass-edge sticky top-28 rounded-[1.75rem] p-4 md:p-5">
          <p className="t-eyebrow px-2">Seasons</p>
          <ul className="no-scrollbar mt-4 flex gap-1 overflow-x-auto lg:flex-col">
            {YEARS.map((year) => {
              const current = year === activeYear;
              return (
                <li key={year} className="shrink-0">
                  <a
                    href={`#year-${year}`}
                    aria-current={current ? "location" : undefined}
                    className={cn(
                      "flex items-center justify-between gap-6 rounded-full px-4 py-2 font-mono text-sm tracking-wider transition-all duration-500",
                      current ? "bg-ice text-obsidian" : "text-mist hover:text-white",
                    )}
                  >
                    {year}
                    {current && <span aria-hidden="true" className="size-1.5 rounded-full bg-obsidian" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <ol className="relative space-y-10 border-l border-white/10 pl-6 md:space-y-16 md:pl-12 lg:col-span-9">
        {ENTRIES.map((entry, index) => {
          const rank = RANKS[entry.title];
          const isFirstOfYear = !firstOfYear.has(entry.year);
          firstOfYear.add(entry.year);
          return (
            <li
              key={entry.key}
              id={isFirstOfYear ? `year-${entry.year}` : undefined}
              data-year={entry.year}
              ref={(node) => {
                entryRefs.current[index] = node;
              }}
              className="relative scroll-mt-40"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-10 size-2.5 rounded-full bg-cyan shadow-[0_0_14px_rgba(98,228,255,0.9)] md:-left-[53px]"
              />
              <Reveal amount={0.15}>
                <article className="glass glass-edge grid gap-6 rounded-[2rem] p-5 md:grid-cols-[1.05fr_1fr] md:p-6">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-graphite">
                    <Photo
                      src={entry.image}
                      alt={`${entry.title} achievement photograph`}
                      sizes="(min-width:1024px) 38vw, (min-width:768px) 45vw, 100vw"
                      transform="w_1000"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-6 py-2 pr-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="glass glass-pill t-meta px-3 py-1.5 text-ice">{entry.year}</span>
                        {entry.videoLink && <span className="t-meta">Video available</span>}
                      </div>

                      {rank && (
                        <p className="mt-6 flex flex-wrap items-baseline gap-x-3 font-medium tracking-[-0.05em] text-white">
                          {/^\d+$/.test(rank.value) ? (
                            <>
                              <span className="text-6xl leading-[0.85] md:text-7xl">{rank.value}</span>
                              <span className="text-2xl text-ice">{rank.suffix}</span>
                            </>
                          ) : (
                            <span className="text-4xl leading-none md:text-5xl">{rank.value}</span>
                          )}
                          <span className="t-meta tracking-[0.16em] uppercase text-ice/80">{rank.kind}</span>
                        </p>
                      )}

                      <h3 className="t-h3 mt-6 text-white">{entry.title}</h3>
                      <div className="mt-4 text-[0.98rem] leading-relaxed text-silver/80">{entry.description}</div>
                    </div>

                    {entry.videoLink && (
                      <a
                        href={entry.videoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-glass self-start"
                      >
                        <Play aria-hidden="true" className="size-4" />
                        Watch video
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
