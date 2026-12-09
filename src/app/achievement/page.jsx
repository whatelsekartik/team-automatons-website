import PageHeader from "@/components/ui/PageHeader";
import Photo from "@/components/ui/Photo";
import ParallaxMedia from "@/components/ui/ParallaxMedia";
import AchievementArchive from "@/components/achievements/AchievementArchive";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: "Achievement",
  description: "Team Automatons achievement archive, 2015 to 2026: ABU Robocon and International Rover Challenge results.",
};

export default function AchievementPage() {
  return (
    <>
      <PageHeader
        eyebrow="Achievement · Team legacy"
        title="Twelve seasons of the arena."
        lede="The team's ABU Robocon and International Rover Challenge results from 2015 to 2026, with photographs and video links where they are available."
      />

      <section aria-label="Featured result" className="px-5 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="glass glass-edge relative overflow-hidden rounded-[2.5rem]">
            <div className="relative aspect-[16/9] md:aspect-[21/9]">
              <ParallaxMedia distance={6} className="absolute inset-0">
                <Photo
                  src="/achievements/robocon-team.jpg"
                  alt="Team Automatons with its Robocon robots"
                  priority
                  sizes="(min-width:1400px) 1300px, 100vw"
                  transform="w_2000"
                  position="center 35%"
                />
              </ParallaxMedia>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/30 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex flex-col items-start gap-4 md:inset-x-12 md:bottom-12 md:flex-row md:items-end md:justify-between">
                <div className="glass glass-strong glass-edge rounded-[2rem] px-7 py-6 md:px-10 md:py-8">
                  <p className="t-eyebrow">Featured result</p>
                  <p className="mt-4 flex items-baseline gap-4 font-medium tracking-[-0.06em] text-white">
                    <span className="text-[clamp(4.5rem,11vw,9rem)] leading-[0.8]">AIR 2</span>
                  </p>
                  <p className="t-lede mt-3 text-[1.1rem]">
                    in <span className="text-ice">Robocon 2024</span>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="archive-title" className="px-5 py-28 md:px-12 md:py-40 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 id="archive-title" className="sr-only">
            Achievement archive
          </h2>
          <AchievementArchive />
        </div>
      </section>
    </>
  );
}
