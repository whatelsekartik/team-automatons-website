"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import { TEAM_DATA } from "@/data/team";
import Photo from "@/components/ui/Photo";
import MemberCard from "@/components/team/MemberCard";
import { cn } from "@/lib/utils";

const YEARS = Array.from({ length: 2026 - 2012 + 1 }, (_, i) => 2012 + i);
const DEFAULT_YEAR = 2026;
const EASE = [0.16, 1, 0.3, 1];

/** Roster categories are every array on a year record (e.g. "BTech Members"). */
function categoriesFor(yearData) {
  if (!yearData) return [];
  return Object.keys(yearData).filter((key) => key !== "groupPhoto" && Array.isArray(yearData[key]));
}

function countMembers(yearData) {
  return categoriesFor(yearData).reduce((sum, category) => sum + yearData[category].length, 0);
}

export default function TeamExplorer() {
  const [year, setYear] = useState(DEFAULT_YEAR);
  const railRef = useRef(null);
  const tabRefs = useRef({});
  const reduce = useReducedMotion();

  const yearData = TEAM_DATA[year];
  const categories = useMemo(() => categoriesFor(yearData), [yearData]);
  const memberCount = countMembers(yearData);
  const index = YEARS.indexOf(year);
  const progress = index / (YEARS.length - 1);

  // Keep the selected season centred within the timeline (never scrolls the page).
  useEffect(() => {
    const tab = tabRefs.current[year];
    const rail = railRef.current;
    if (tab && rail) {
      rail.scrollTo({
        left: tab.offsetLeft - rail.clientWidth / 2 + tab.clientWidth / 2,
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }, [year, reduce]);

  function goTo(nextIndex) {
    const clamped = YEARS[Math.min(YEARS.length - 1, Math.max(0, nextIndex))];
    setYear(clamped);
    requestAnimationFrame(() => tabRefs.current[clamped]?.focus({ preventScroll: true }));
  }

  function onRailKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(YEARS.length - 1);
    }
  }

  return (
    <div>
      <div className="glass glass-edge rounded-[2rem] py-5">
        <div className="flex items-center justify-between gap-4 px-6 md:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="t-eyebrow">Timeline 2012 – 2026</span>
            <span className="t-meta hidden sm:inline">Filled marker: member roster published</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous season"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              className="glass glass-pill grid size-10 place-items-center text-silver transition-colors hover:text-white disabled:opacity-35"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next season"
              onClick={() => goTo(index + 1)}
              disabled={index === YEARS.length - 1}
              className="glass glass-pill grid size-10 place-items-center text-silver transition-colors hover:text-white disabled:opacity-35"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          role="tablist"
          aria-label="Team seasons"
          onKeyDown={onRailKeyDown}
          className="no-scrollbar mask-x mt-5 overflow-x-auto"
        >
          <div className="relative flex w-max px-16 py-6">
            <div className="absolute top-8 h-px bg-white/10 left-[calc(4rem+38px)] right-[calc(4rem+38px)]" aria-hidden="true">
              <motion.div
                animate={{ scaleX: progress }}
                transition={{ duration: reduce ? 0 : 1, ease: EASE }}
                className="h-px origin-left bg-gradient-to-r from-ice/60 via-cyan to-cyan shadow-[0_0_12px_rgba(98,228,255,0.6)]"
              />
            </div>

            {YEARS.map((y) => {
              const active = y === year;
              const hasRoster = countMembers(TEAM_DATA[y]) > 0;
              return (
                <button
                  key={y}
                  ref={(node) => {
                    tabRefs.current[y] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`team-year-${y}`}
                  aria-selected={active}
                  aria-controls="team-roster"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setYear(y)}
                  className="group flex w-[76px] shrink-0 flex-col items-center gap-4 rounded-xl py-1"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-4 rotate-45 border transition-all duration-500 ease-expo",
                      active
                        ? "scale-110 border-cyan bg-cyan shadow-[0_0_24px_rgba(98,228,255,0.85)]"
                        : hasRoster
                          ? "border-ice/60 bg-ice/25 group-hover:border-cyan"
                          : "border-white/25 bg-obsidian group-hover:border-white/50",
                    )}
                  />
                  <span
                    className={cn(
                      "font-mono text-sm tracking-[0.08em] transition-colors duration-300",
                      active ? "text-white" : "text-mist group-hover:text-silver",
                    )}
                  >
                    {y}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div id="team-roster" role="tabpanel" aria-labelledby={`team-year-${year}`} className="mt-12 md:mt-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={year}
            initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14, filter: "blur(6px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <header className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-0 select-none text-[clamp(6rem,22vw,17rem)] font-medium leading-none tracking-[-0.07em] text-white/[0.035] md:-top-16"
              >
                {year}
              </span>
              <p className="t-eyebrow relative">Season {year}</p>
              <h2 className="t-h2 relative mt-4 text-white">Team {year}</h2>
              <p className="t-meta relative mt-5">
                {memberCount > 0
                  ? `${memberCount} ${memberCount === 1 ? "member" : "members"} listed${categories.length ? ` · ${categories.join(" · ")}` : ""}`
                  : "No member records are published for this season yet."}
              </p>
            </header>

            {yearData?.groupPhoto && (
              <figure className="glass-edge relative mt-12 aspect-[16/9] overflow-hidden rounded-[2rem] md:mt-16">
                <Photo
                  src={yearData.groupPhoto}
                  alt={`Team Automatons ${year} group photograph`}
                  fallbackLabel={`Group photograph for ${year} is not available`}
                  sizes="(min-width:1280px) 1200px, 100vw"
                  transform="w_1600"
                />
                <figcaption className="glass glass-pill absolute bottom-4 left-4 px-4 py-2">
                  <span className="t-eyebrow text-[0.62rem]">Group photograph · {year}</span>
                </figcaption>
              </figure>
            )}

            {categories.map((category) => {
              const members = yearData[category];
              const slug = category.toLowerCase().replace(/\s+/g, "-");
              return (
                <section key={category} aria-labelledby={`team-${year}-${slug}`} className="mt-20 md:mt-28">
                  <div className="flex items-end justify-between gap-6 border-b border-white/10 pb-5">
                    <h3 id={`team-${year}-${slug}`} className="t-h3 text-white">
                      {category}
                    </h3>
                    <span className="t-meta">{String(members.length).padStart(2, "0")}</span>
                  </div>
                  <ul className="mt-10 grid gap-5 sm:grid-cols-2 md:gap-6 xl:grid-cols-3">
                    {members.map((member, memberIndex) => (
                      <li key={member.id ?? `${member.name}-${memberIndex}`}>
                        <MemberCard
                          name={member.name}
                          role={member.role}
                          companyRole={member.companyRole}
                          photo={member.photo}
                          email={member.email}
                          linkedin={member.linkedin}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}

            {memberCount === 0 && (
              <div className="glass glass-edge mt-16 flex flex-col items-center gap-5 rounded-[2rem] px-8 py-20 text-center">
                <Users aria-hidden="true" className="size-7 text-ice/80" strokeWidth={1.4} />
                <p className="t-h3 text-white">Roster archive pending</p>
                <p className="t-lede max-w-md text-[1rem]">
                  Member records for {year} are not published on this page yet. Only confirmed records are listed here.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
