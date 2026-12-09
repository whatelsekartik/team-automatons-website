import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** Shared inner-page hero: eyebrow, display title, lede and optional meta/children. */
export default function PageHeader({ eyebrow, title, lede, meta, children, className, titleClassName }) {
  return (
    <header className={cn("relative px-5 pb-16 pt-36 md:px-12 md:pb-24 md:pt-44 lg:px-20", className)}>
      <div className="mx-auto max-w-[1400px]">
        {eyebrow && (
          <Reveal className="flex items-center gap-3 t-eyebrow">
            <span aria-hidden="true" className="h-px w-10 bg-ice/60" />
            {eyebrow}
          </Reveal>
        )}
        <Reveal as="h1" blur delay={0.08} className={cn("t-h1 mt-8 max-w-[16ch] text-balance text-white", titleClassName)}>
          {title}
        </Reveal>
        {lede && (
          <Reveal delay={0.2} className="t-lede mt-8 max-w-2xl text-pretty">
            {lede}
          </Reveal>
        )}
        {meta && (
          <Reveal delay={0.28} className="t-meta mt-10">
            {meta}
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.32} className="mt-12">
            {children}
          </Reveal>
        )}
      </div>
    </header>
  );
}
