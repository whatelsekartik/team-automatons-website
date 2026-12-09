import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Photo from "@/components/ui/Photo";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import SectionHeading from "@/components/ui/SectionHeading";
import StackCards from "@/components/ui/StackCards";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: "ABU Robocon",
  description: "ABU Robocon with Team Automatons: the competition format, three stages and the 2026 Kung Fu Quest theme.",
};

const VIDEO_URL = "https://youtu.be/HL3Va9hd-0o?si=-0HVNmztbxSeza2V";

const STAGES = [
  {
    label: "Stage 1",
    title: "Solution ideas submission",
    description:
      "All teams are required to submit detailed technical documentation which includes the robot's designs and the justifications behind those design choices. The documentation is evaluated out of 100 points.",
  },
  {
    label: "Stage 2",
    title: "Proof of Concept submission",
    description:
      "Teams are evaluated based on videos showcasing robots performing the competition tasks according to the rulebook guidelines.",
  },
  {
    label: "Stage 3",
    title: "Finals",
    description:
      "Based on the Stage 1 and Stage 2 scores, top 50 teams are selected for the final one-on-one competition at the national host college.",
  },
];

export default function RoboconPage() {
  return (
    <>
      <section aria-labelledby="robocon-title" className="relative isolate min-h-[92svh] overflow-hidden">
        <ParallaxMedia distance={6} className="absolute inset-0">
          <Photo
            src="/achievements/robocon-team.jpg"
            alt="Team Automatons at ABU Robocon"
            priority
            sizes="100vw"
            transform="w_2000"
            position="center 30%"
          />
        </ParallaxMedia>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_40%,rgba(98,228,255,0.12),transparent_70%)]" />

        <div className="relative z-10 flex min-h-[92svh] flex-col justify-end px-5 pb-16 pt-40 md:px-12 md:pb-24 lg:px-20">
          <Reveal className="t-eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-ice/70" />
            Asia-Pacific Broadcasting Union · Robot contest
          </Reveal>
          <h1 id="robocon-title" className="t-display mt-6 uppercase text-white" style={{ fontSize: "clamp(3.2rem, 12.4vw, 13.5rem)" }}>
            <span className="block overflow-hidden pb-[0.04em]">
              <Reveal as="span" blur immediate y={80} className="block">
                ABU
              </Reveal>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <Reveal as="span" blur immediate y={80} delay={0.12} className="text-gradient block">
                Robocon
              </Reveal>
            </span>
          </h1>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal delay={0.3} className="t-lede max-w-md text-balance">
              The Ultimate Playground for Engineering Excellence
            </Reveal>
            <Reveal delay={0.4}>
              <span className="glass glass-pill t-meta inline-flex px-5 py-2.5 text-white">AIR 2 · Robocon 2024</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="what-is-robocon" className="px-5 py-28 md:px-12 md:py-40 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading index="01" eyebrow="The competition" title="What is Robocon?" id="what-is-robocon" />
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-silver/85">
              <Reveal>
                <p>
                  ABU Robocon (Asia-Pacific Broadcasting Union Robot Contest) is an Asian-Oceanian college robot competition.
                  Founded in 2002, it acts as a platform for engineering students to demonstrate their technical skills,
                  innovation, and teamwork.
                </p>
              </Reveal>
              <Reveal>
                <p>
                  Each year, a unique theme is announced, presenting a complex challenge that requires teams to build
                  autonomous and manual robots to complete specific tasks within a time limit.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal className="glass-edge relative aspect-[4/5] overflow-hidden rounded-[2.25rem] lg:col-span-6">
            <ParallaxMedia distance={6} className="absolute inset-0">
              <Photo src="/achievements/legacy-placeholder.jpg" alt="Robocon arena photograph" sizes="(min-width:1024px) 45vw, 100vw" transform="w_1100" />
            </ParallaxMedia>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="road-to-victory" className="px-5 py-28 md:px-12 md:py-40 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading index="02" eyebrow="Three stages" title="Road to Victory" id="road-to-victory">
            A progression from documented ideas, to proven robots, to the national finals. Keep scrolling to stack each stage.
          </SectionHeading>
          <div className="mt-16 md:mt-24">
            <StackCards cards={STAGES} ariaLabel="Robocon competition stages" />
          </div>
        </div>
      </section>

      <section aria-labelledby="theme-2026" className="px-5 py-28 md:px-12 md:py-40 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="glass-edge relative aspect-[4/5] overflow-hidden rounded-[2.5rem] lg:col-span-6">
            <Photo src="/achievements/robocon-2026.jpg" alt="Robocon 2026 Kung Fu Quest" sizes="(min-width:1024px) 45vw, 100vw" transform="w_1200" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
          </Reveal>

          <div className="lg:col-span-6 lg:pl-10">
            <Reveal>
              <p className="t-eyebrow">Theme 2026</p>
            </Reveal>
            <Reveal as="h2" id="theme-2026" blur className="t-display mt-6 text-white" style={{ fontSize: "clamp(3.25rem, 8vw, 8rem)" }}>
              Kung Fu Quest
            </Reveal>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-silver/85">
              <Reveal delay={0.1}>
                <p>
                  The theme for ABU Robocon 2026, hosted in Hong Kong, is &quot;Kung Fu Quest,&quot; merging martial arts with
                  robotics. Teams use two robots (manual R1 and autonomous R2) to assemble weapons, collect sacred Kung Fu
                  Scrolls in the Meihua Forest, and play a strategic Tic-Tac-Toe game to become a &quot;Kung Fu Master&quot;.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>The competition emphasizes discipline, strategy, and teamwork, inspired by Kung Fu philosophy and training.</p>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-stretch">
              <a
                href={VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-edge group flex flex-1 items-center gap-5 rounded-[1.75rem] p-5 transition-transform duration-700 ease-expo hover:-translate-y-1"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-obsidian transition-transform duration-700 ease-expo group-hover:scale-110">
                  <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
                </span>
                <span>
                  <span className="block text-base text-white">Watch the theme video</span>
                  <span className="t-meta mt-1 block">Opens on YouTube</span>
                </span>
              </a>
              <span className="glass glass-pill t-meta inline-flex items-center justify-center px-6 py-4 text-silver/85">
                Hong Kong, China
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-3 pb-32 pt-10 md:px-6">
        <div className="glass glass-edge mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 rounded-[2.5rem] p-8 md:flex-row md:items-center md:p-14">
          <div>
            <p className="t-eyebrow">The archive</p>
            <h2 className="t-h3 mt-4 text-white">Every Robocon result, season by season.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/achievement" className="btn btn-primary">
              Achievement archive
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/gallery" className="btn btn-glass">
              Photo gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
