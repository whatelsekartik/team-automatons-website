import { ArrowUpRight, FileText, Play } from "lucide-react";
import GlassButton from "@/components/ui/GlassButton";
import Photo from "@/components/ui/Photo";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import RoverStage from "@/components/three/RoverStage";
import IrcStory from "@/components/irc/IrcStory";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "International Rover Challenge",
  description: "Team Automatons at the International Rover Challenge: Kartikeya 2.0 and the ABEx, R&DO, ID&MO and PIMA missions.",
};

const ANNOTATIONS = [
  { x: "18%", y: "28%", label: "Kartikeya 2.0", sub: "Rover model · IRC 2026", side: "right" },
  { x: "78%", y: "34%", label: "Autonomous delivery", sub: "R&DO mission", side: "left" },
  { x: "82%", y: "62%", label: "Sample collection", sub: "ABEx mission", side: "left" },
];

const INTRO = [
  "SPROS IRC is a space robotics engineering competition. It challenges university students to conceptualise, design, develop and operate an astronaut-assistive next-generation space Rover and perform specific missions in Mars simulated conditions.",
  "The objective of the competition is to provide students with a real-world interdisciplinary engineering experience, combining practical engineering skills with soft skills, including business planning and project management.",
  "Commencing this year, teams will get the opportunity to perform autonomous operations in Delivery Mission.",
];

const EXPERIENCE = [
  "Team Automatons boldly entered the International Rover Challenge (IRC) 2025, ready to test our rover on tough terrain that resembled Martian conditions, with sandy dunes and rocky craters. We faced teams from around the world in this prestigious space robotics competition, where participants worked to build advanced machines capable of planetary tasks such as sample handling and obstacle navigation.",
  "Our rover was engineered for durability and precision, featuring robust grippers, wheels capable of traversing sharp rocks, and intelligent onboard computing systems that enabled safe path planning and hazard avoidance.",
  "Countless hours were spent in the lab refining sensors, tuning control systems for smooth motion, and integrating vision systems with mechanical components to achieve reliable autonomous operation. Challenges were frequent (components failed, code malfunctioned, and systems required repeated calibration), but each setback strengthened our teamwork.",
  "By collaborating across mechanical, electronics, and software domains, we learned the importance of resilience, coordination, and problem-solving under pressure. These experiences not only improved our technical capabilities but also reinforced our unity as a team. With valuable insights gained in autonomous navigation and real-world testing, we now look ahead to IRC 2026 with renewed confidence. Equipped with experience and determination, Team Automatons is committed to returning with a more capable rover and a stronger competitive edge, aiming for the top position.",
];

const MOSAIC = [
  "/irc/IRC 25 Day1 [DoPy] 18.jpg",
  "/irc/IRC 25 Day1 [DoPy] 37.jpg",
  "/irc/IRC 25 Day1 [DoPy] 21.jpg",
  "/irc/IRC 25 Day1 [DoPy] 39.jpg",
  "/irc/IRC 25 Day1 [DoPy] 84.jpg",
  "/irc/IRC 25 Day2 [DoPy] 4.jpg",
];

export default function IrcPage() {
  return (
    <>
      <section aria-labelledby="irc-title" className="relative isolate min-h-[100svh] overflow-hidden">
        <RoverStage
          poster="/irc/rado.webp"
          posterAlt="Kartikeya 2.0, Team Automatons rover for the International Rover Challenge"
          annotations={ANNOTATIONS}
          priority
          className="absolute inset-x-0 top-[12%] h-[62%] md:left-[36%] md:right-[-4%] md:top-[10%] md:h-[78%]"
        />

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-between px-5 pb-10 pt-32 md:px-12 lg:px-20">
          <Reveal className="t-eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-cyan shadow-[0_0_12px_rgba(98,228,255,0.9)]" />
            International Rover Challenge · 2026
          </Reveal>

          <div className="max-w-[640px]">
            <h1 id="irc-title" className="t-display text-balance text-white" style={{ fontSize: "clamp(3rem, 8.6vw, 9.5rem)" }}>
              <span className="block overflow-hidden pb-[0.04em]">
                <Reveal as="span" blur immediate y={80} className="block">
                  Traversing the
                </Reveal>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <Reveal as="span" blur immediate y={80} delay={0.12} className="text-gradient block">
                  Red Planet.
                </Reveal>
              </span>
            </h1>
            <Reveal delay={0.3} className="t-lede mt-8 max-w-md">
              Presenting <span className="text-white">Kartikeya 2.0</span>. Engineered for extreme terrain and autonomous exploration.
            </Reveal>
            <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-3">
              <GlassButton href="#missions" variant="primary">
                Explore the missions
              </GlassButton>
              <GlassButton href={SITE.rulebook}>
                <FileText aria-hidden="true" className="size-4" />
                Download rulebook
              </GlassButton>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="irc-intro-title" className="px-5 py-28 md:px-12 md:py-40 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="glass glass-edge relative aspect-[4/5] overflow-hidden rounded-[2.25rem] lg:sticky lg:top-40">
              <Photo src="/irc/lighthouse.jpg" alt="Lighthouse at Udupi" sizes="(min-width:1024px) 40vw, 100vw" transform="w_1000" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading index="01" eyebrow="Welcome to IRC" title="Discover the innovator in you." id="irc-intro-title" />
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-silver/85">
              {INTRO.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Stagger className="mt-12 grid gap-4 sm:grid-cols-2" step={0.1}>
              <StaggerItem>
                <div className="glass glass-edge rounded-[1.75rem] p-6">
                  <p className="t-eyebrow">Date</p>
                  <p className="mt-4 text-2xl font-light text-white">Jan 28 – Feb 2</p>
                  <p className="t-meta mt-2">2026</p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="glass glass-edge rounded-[1.75rem] p-6">
                  <p className="t-eyebrow">Venue</p>
                  <p className="mt-4 text-2xl font-light text-white">Udupi, Karnataka</p>
                  <p className="t-meta mt-2">India</p>
                </div>
              </StaggerItem>
            </Stagger>

            <Reveal className="glass glass-strong glass-edge mt-6 rounded-[1.75rem] p-7 md:p-8">
              <p className="t-eyebrow">IRC 2026 Finals</p>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-silver/85">
                The IRC 2026 Finals will be performed within a specially designed{" "}
                <span className="text-white">20,000 square meter</span> simulated landscape called Sproscape. It will be the
                world&apos;s largest arena of its kind.
              </p>
            </Reveal>

            <Reveal className="mt-10 flex flex-wrap gap-3">
              <GlassButton href={SITE.rulebook}>
                <FileText aria-hidden="true" className="size-4" />
                IRC 2026 rulebook (PDF)
              </GlassButton>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="missions" aria-labelledby="missions-title" className="px-5 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading index="02" eyebrow="Mission-based narrative" title="Four missions. One rover." id="missions-title">
            Each mission in the IRC tests a different part of the rover: science, navigation and delivery, manipulation, and the project as a whole.
          </SectionHeading>
          <div className="mt-20 md:mt-28">
            <IrcStory />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-title" className="px-5 py-28 md:px-12 md:py-40 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading index="03" eyebrow="IRC 2025 experience" title="Tested on Martian-like terrain." id="experience-title" />

          <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 md:auto-rows-[260px] md:grid-cols-6 md:gap-5">
            {MOSAIC.map((src, index) => {
              const spans = [
                "md:col-span-3 md:row-span-2",
                "md:col-span-3",
                "md:col-span-2",
                "md:col-span-2 md:row-span-2",
                "md:col-span-2",
                "md:col-span-2",
              ];
              return (
                <Reveal key={src} amount={0.1} className={`glass-edge relative overflow-hidden rounded-[1.75rem] ${spans[index]}`}>
                  <ParallaxMedia distance={5} className="absolute inset-0">
                    <Photo src={src} alt={`Team Automatons at IRC 2025, photograph ${index + 1}`} sizes="(min-width:768px) 40vw, 50vw" transform="w_1000" />
                  </ParallaxMedia>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 text-lg leading-relaxed text-silver/85 lg:col-span-8">
              {EXPERIENCE.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="lg:col-span-4">
              <a
                href="https://youtu.be/7J0k4ZvheAQ?si=NBAhqw9iMOgBI1e7"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-edge group flex h-full flex-col justify-between gap-10 rounded-[2rem] p-8 transition-transform duration-700 ease-expo hover:-translate-y-1"
              >
                <span className="grid size-14 place-items-center rounded-full bg-white/[0.08] ring-1 ring-white/15 transition-transform duration-700 ease-expo group-hover:scale-110">
                  <Play aria-hidden="true" className="size-5 text-white" />
                </span>
                <span>
                  <span className="t-h3 block text-white">IRC 2025 after movie</span>
                  <span className="t-meta mt-3 flex items-center gap-2">
                    Watch our journey on YouTube
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-3 pb-32 pt-10 md:px-6">
        <div className="glass glass-strong glass-edge relative mx-auto max-w-[1400px] overflow-hidden rounded-[3rem] px-6 py-20 text-center md:px-16 md:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(98,228,255,0.14),transparent_70%)]" />
          <p className="t-eyebrow relative">Rulebook &amp; next steps</p>
          <h2 className="t-h1 relative mx-auto mt-6 max-w-[16ch] text-balance text-white">Read the rules. Join the next run.</h2>
          <div className="relative mt-12 flex flex-wrap justify-center gap-3">
            <GlassButton href={SITE.rulebook} variant="primary">
              <FileText aria-hidden="true" className="size-4" />
              Download the IRC 2026 rulebook
            </GlassButton>
            <GlassButton href="/contact">Contact the team</GlassButton>
          </div>
        </div>
      </section>
    </>
  );
}
