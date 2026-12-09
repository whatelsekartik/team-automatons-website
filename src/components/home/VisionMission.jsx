import { Target, Telescope } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MISSION, VISION } from "@/lib/site";

export default function VisionMission() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="relative px-5 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:sticky lg:top-40 lg:col-span-4 lg:self-start">
          <SectionHeading index="03" eyebrow="Direction" title="Why we build." id="vision-title" />
        </div>

        <div className="space-y-8 lg:col-span-8 lg:space-y-12">
          <Reveal>
            <article className="glass glass-edge glass-strong relative overflow-hidden rounded-[2.5rem] p-8 md:p-14">
              <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 size-[380px] rounded-full bg-cyan/10 blur-[100px]" />
              <div className="flex items-center justify-between gap-6">
                <h3 className="t-eyebrow">Vision</h3>
                <Telescope aria-hidden="true" className="size-7 text-ice" strokeWidth={1.4} />
              </div>
              <p className="t-h2 mt-10 text-balance text-white">{VISION}</p>
            </article>
          </Reveal>

          <Reveal className="lg:ml-[16%]">
            <article className="glass glass-edge glass-soft relative overflow-hidden rounded-[2.5rem] p-8 md:p-14">
              <div className="flex items-center justify-between gap-6">
                <h3 className="t-eyebrow">Mission</h3>
                <Target aria-hidden="true" className="size-7 text-silver/80" strokeWidth={1.4} />
              </div>
              <p className="mt-10 text-balance text-2xl leading-snug tracking-[-0.02em] text-silver md:text-[2rem] md:leading-[1.25]">
                {MISSION}
              </p>
              <div aria-hidden="true" className="mt-10 h-px w-full bg-gradient-to-r from-ice/50 via-ice/10 to-transparent" />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
