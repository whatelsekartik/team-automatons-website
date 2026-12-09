import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Photo from "@/components/ui/Photo";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SPONSORS, TIER_CONFIG } from "@/data/sponsors";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Sponsors",
  description: "The title, platinum, gold, silver and bronze partners supporting Team Automatons.",
};

const TIERS = [
  { key: "platinum", grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4", tile: "h-40 md:h-44" },
  { key: "gold", grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5", tile: "h-32" },
  { key: "silver", grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5", tile: "h-28" },
  { key: "bronze", grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5", tile: "h-24" },
];

/** Logo on a frosted-white plate so dark marks keep strong contrast. Logos are never stretched. */
function PartnerTile({ partner, tileHeight }) {
  return (
    <a
      href={partner.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${partner.name.trim()} (opens in a new tab)`}
      className="group flex flex-col gap-4"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.5rem] bg-[linear-gradient(170deg,#ffffff,#e4edf7)] p-6 shadow-[inset_0_1px_0_#ffffff,0_24px_50px_-28px_rgba(0,0,0,0.9)] ring-1 ring-white/25 transition-transform duration-700 ease-expo group-hover:-translate-y-1 group-focus-visible:-translate-y-1",
          tileHeight,
        )}
      >
        <div className="relative h-full w-full">
          <Photo
            src={partner.logo}
            alt=""
            fit="contain"
            transform="w_700"
            sizes="(min-width:1024px) 20vw, 45vw"
            fallback={<span className="font-mono text-xs text-neutral-500">{partner.name.trim()}</span>}
            className="transition-transform duration-700 ease-expo group-hover:scale-[1.05]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-ice/25 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="text-sm text-silver">{partner.name.trim()}</span>
        <ArrowUpRight aria-hidden="true" className="size-3.5 text-mist transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </a>
  );
}

export default function SponsorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Partners who power the build."
        lede="Our sponsors, grouped by tier from title sponsor to bronze. Every logo links to the partner's website or location."
      />

      <section aria-labelledby="tier-title" className="px-5 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="glass glass-edge glass-strong relative overflow-hidden rounded-[2.5rem] p-6 md:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(98,228,255,0.14),transparent_70%)]"
              />
              <div className="relative grid items-center gap-10 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="t-eyebrow">Title sponsor</p>
                  <h2 id="tier-title" className="t-h2 mt-5 text-white">
                    {TIER_CONFIG.title.label.replace(/s$/, "")}
                  </h2>
                  <p className="t-lede mt-6 text-[1rem]">The principal partner recognised as Team Automatons&apos; title sponsor.</p>
                </div>
                <div className="md:col-span-7">
                  {SPONSORS.title.map((partner) => (
                    <PartnerTile key={partner.name} partner={partner} tileHeight="h-56 md:h-72" />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {TIERS.map((tier) => {
        const partners = SPONSORS[tier.key];
        const headingId = `tier-${tier.key}`;
        return (
          <section key={tier.key} aria-labelledby={headingId} className="px-5 py-24 md:px-12 md:py-32 lg:px-20">
            <div className="mx-auto max-w-[1400px]">
              <div className="flex items-end justify-between gap-6 border-b border-white/10 pb-6">
                <h2 id={headingId} className="t-h2 text-white">
                  {TIER_CONFIG[tier.key].label}
                </h2>
                <span className="t-meta">{String(partners.length).padStart(2, "0")} partners</span>
              </div>
              <Stagger as="ul" className={cn("mt-12 grid gap-x-6 gap-y-12", tier.grid)} step={0.05}>
                {partners.map((partner) => (
                  <StaggerItem as="li" key={`${tier.key}-${partner.name}`}>
                    <PartnerTile partner={partner} tileHeight={tier.tile} />
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        );
      })}

      <section className="px-3 pb-32 pt-10 md:px-6">
        <div className="glass glass-edge mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 rounded-[2.5rem] p-8 md:flex-row md:items-center md:p-14">
          <div>
            <p className="t-eyebrow">Partnership</p>
            <h2 className="t-h3 mt-4 text-white">Interested in supporting the team?</h2>
            <p className="t-lede mt-3 text-[1rem]">Get in touch through the contact page and the team will respond.</p>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Contact the team
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
