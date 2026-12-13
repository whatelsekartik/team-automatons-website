import GlassButton from "@/components/ui/GlassButton";
import RoverStage from "@/components/three/RoverStage";
import { Reveal } from "@/components/ui/Reveal";

const ANNOTATIONS = [
  { x: "17%", y: "27%", label: "Kartikeya 2.0", sub: "IRC 2026 rover", side: "right" },
  { x: "74%", y: "31%", label: "Autonomous delivery", sub: "R&DO mission", side: "left" },
  { x: "81%", y: "50%", label: "Sample handling", sub: "ABEx mission", side: "left" },
];

const CHIPS = ["ABU ROBOCON 2026 · Kung Fu Quest", "IRC 2026 · Kartikeya 2.0", "IRC 2026 · World Rank 12th"];

export default function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate h-[145vh] md:h-[165vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Atmospheric glow behind the rover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[38%] h-[52vw] max-h-[780px] min-h-[320px] w-[52vw] min-w-[320px] max-w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/[0.07] blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] h-[28vw] max-h-[420px] min-h-[180px] w-[40vw] min-w-[220px] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[80px]"
        />

        <RoverStage
          poster="/irc/rado_final.webp"
          posterAlt="Team Automatons rover, Kartikeya 2.0"
          annotations={ANNOTATIONS}
          priority
          className="absolute inset-x-[-2%] top-[4%] h-[76%] md:inset-x-[-4%] md:top-[2%] md:h-[86%] lg:inset-x-[-6%] lg:top-0 lg:h-[90%]"
        />

        <div className="relative z-10 flex h-full flex-col justify-between px-5 pb-8 pt-32 md:px-12 md:pb-10 lg:px-20">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <Reveal className="t-eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-cyan shadow-[0_0_12px_rgba(98,228,255,0.9)]" />
              PCCOE · Robotics &amp; Engineering
            </Reveal>
            <Reveal delay={0.35} className="hidden md:block">
              <span className="glass glass-pill t-meta inline-flex items-center gap-2 px-4 py-2 text-silver/85">
                <span aria-hidden="true" className="inline-block size-1 rounded-full bg-cyan/80" />
                Scroll to explore Kartikeya 2.0
              </span>
            </Reveal>
          </div>

          <div className="mt-auto">
            <h1
              id="hero-title"
              className="t-display uppercase text-white"
              style={{ fontSize: "clamp(2.9rem, 11.2vw, 12.5rem)" }}
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <Reveal as="span" blur immediate y={90} delay={0.1} className="block">
                  Team
                </Reveal>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <Reveal as="span" blur immediate y={90} delay={0.22} className="text-gradient block">
                  Automatons
                </Reveal>
              </span>
            </h1>

            <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
              <Reveal delay={0.4} className="t-lede max-w-md text-balance text-silver/90">
                Rising to the challenge raised by dreams.
              </Reveal>
              <Reveal delay={0.5} className="flex flex-wrap gap-3">
                <GlassButton href="#competitions" variant="primary">
                  Explore Our Work
                </GlassButton>
                <GlassButton href="/team">Meet The Team</GlassButton>
              </Reveal>
            </div>

            <Reveal delay={0.6} className="mt-10 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
              {CHIPS.map((chip) => (
                <span key={chip} className="glass glass-pill t-meta px-4 py-2 text-silver/80">
                  {chip}
                </span>
              ))}
            </Reveal>
          </div>
        </div>

        <a
          href="#identity"
          aria-label="Scroll to the next section"
          className="absolute bottom-10 right-8 z-10 hidden h-16 w-px overflow-hidden bg-white/15 md:block"
        >
          <span aria-hidden="true" className="scroll-cue absolute inset-0 block" />
        </a>
      </div>
    </section>
  );
}
