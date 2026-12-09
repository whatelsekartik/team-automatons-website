import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/** Shared section heading: index marker, mono eyebrow, display title and lede. */
export default function SectionHeading({ index, eyebrow, title, children, align = "left", id, className }) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal className={cn("flex items-center gap-4", align === "center" && "justify-center")}>
        {index && <span className="font-mono text-xs tracking-wider text-mist">{index}</span>}
        <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-ice/80 to-transparent" />
        <span className="t-eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08} as="h2" id={id} className="t-h2 mt-6 text-balance text-white">
        {title}
      </Reveal>
      {children && (
        <Reveal delay={0.16} className="t-lede mt-6 max-w-2xl text-pretty">
          {children}
        </Reveal>
      )}
    </div>
  );
}
