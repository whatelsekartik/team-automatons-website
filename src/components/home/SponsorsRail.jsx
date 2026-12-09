import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LogoRail from "@/components/ui/LogoRail";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { allSponsors } from "@/lib/derive";

export default function SponsorsRail() {
  const sponsors = allSponsors();
  const half = Math.ceil(sponsors.length / 2);
  const rowA = sponsors.slice(0, half);
  const rowB = sponsors.slice(half);

  return (
    <section id="partners" aria-labelledby="partners-title" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 px-5 md:flex-row md:items-end md:px-12 lg:px-20">
        <SectionHeading index="05" eyebrow="Partners" title="Industry partners, title to bronze." id="partners-title" />
        <Reveal delay={0.2}>
          <Link href="/sponsors" className="btn btn-glass">
            View all partners
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-16 space-y-5">
        <LogoRail items={rowA} duration={85} label="Sponsors, first row" />
        <LogoRail items={rowB} duration={95} reverse label="Sponsors, second row" />
      </div>
    </section>
  );
}
