import Photo from "@/components/ui/Photo";
import { cn } from "@/lib/utils";

/**
 * Seamless logo marquee. The list is rendered twice so a -50% translate loops
 * without a seam; the duplicate copy is hidden from assistive technology.
 * Logos sit on frosted-white tiles so dark marks keep strong contrast.
 */
export default function LogoRail({ items, duration = 60, reverse = false, label, className }) {
  const loop = [...items, ...items];

  return (
    <div role="region" aria-label={label} className={cn("rail mask-x relative overflow-hidden py-3", className)}>
      <ul
        className="rail-track"
        style={{
          "--rail-duration": `${duration}s`,
          "--rail-gap": "1.25rem",
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {loop.map((item, index) => {
          const duplicate = index >= items.length;
          return (
            <li key={`${item.name}-${index}`} className="shrink-0" aria-hidden={duplicate || undefined}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={duplicate ? -1 : undefined}
                aria-label={duplicate ? undefined : `${item.name} (opens in a new tab)`}
                className="group flex h-24 w-52 items-center justify-center rounded-[1.4rem] bg-[linear-gradient(170deg,#ffffff,#e4edf7)] px-7 shadow-[inset_0_1px_0_#ffffff,0_24px_50px_-28px_rgba(0,0,0,0.9)] ring-1 ring-white/25 transition-transform duration-700 ease-expo hover:-translate-y-1 focus-visible:-translate-y-1 md:w-60"
              >
                <span className="relative block h-12 w-full">
                  <Photo
                    src={item.logo}
                    alt={duplicate ? "" : item.name}
                    fit="contain"
                    transform="w_480"
                    sizes="240px"
                    fallback={<span className="font-mono text-[0.7rem] text-neutral-500">{item.name}</span>}
                    className="transition-transform duration-700 ease-expo group-hover:scale-[1.06]"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
