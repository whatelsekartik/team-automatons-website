import GlassButton from "@/components/ui/GlassButton";
import { Reveal } from "@/components/ui/Reveal";

export default function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="relative px-3 py-28 md:px-6 md:py-44">
      <div className="glass glass-strong glass-edge relative mx-auto max-w-[1400px] overflow-hidden rounded-[3rem] px-6 py-20 text-center md:px-16 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(98,228,255,0.16),transparent_70%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] bottom-0 h-px bg-gradient-to-r from-transparent via-ice/60 to-transparent" />

        <Reveal className="relative">
          <p className="t-eyebrow">Next step</p>
        </Reveal>
        <Reveal as="h2" id="final-cta-title" blur className="relative mx-auto mt-8 max-w-[14ch] text-balance text-white t-display" style={{ fontSize: "clamp(2.75rem, 7.4vw, 7.5rem)" }}>
          Explore. Build. Connect.
        </Reveal>
        <Reveal delay={0.15} className="t-lede relative mx-auto mt-8 max-w-xl text-balance">
          Read the story behind our robots, meet the people building them, or start a conversation with the team.
        </Reveal>

        <Reveal delay={0.25} className="relative mt-12 flex flex-wrap justify-center gap-3">
          <GlassButton href="/activities/recruitment" variant="primary">
            Join the team
          </GlassButton>
          <GlassButton href="/sponsors">Partner with us</GlassButton>
          <GlassButton href="/contact">Contact the team</GlassButton>
        </Reveal>
      </div>
    </section>
  );
}
