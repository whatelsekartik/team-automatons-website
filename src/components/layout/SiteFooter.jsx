import Image from "next/image";
import Link from "next/link";
import { FOOTER_GROUPS, SITE, SOCIAL_LINKS } from "@/lib/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-3 pb-6 pt-24 md:px-6 md:pb-8">
      <div className="glass glass-edge glass-strong relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] px-6 pb-8 pt-14 md:px-14 md:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60%] -translate-x-1/2 rounded-full bg-cyan/10 blur-[120px]" />

        <div className="relative grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="" width={40} height={40} className="size-10 object-contain brightness-0 invert" />
              <span className="text-lg font-medium tracking-tight text-white">Team Automatons</span>
            </div>
            <p className="t-lede mt-6 text-lg text-silver/90">{SITE.tagline}</p>
            <p className="t-meta mt-6">
              Robotics research &amp; development · Pimpri Chinchwad College of Engineering, Pune, India
            </p>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass mt-8 h-10 px-5 text-[0.84rem]"
            >
              Open source on GitHub
            </a>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="t-eyebrow">{group.title}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}`}>
                    <Link href={link.href} className="text-[0.95rem] text-silver/75 transition-colors duration-300 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="relative mt-16 grid gap-10 border-t border-white/[0.08] pt-10 md:grid-cols-3">
          <div>
            <p className="t-eyebrow">Visit</p>
            <p className="mt-4 text-sm leading-relaxed text-silver/85">{SITE.address}</p>
          </div>
          <div>
            <p className="t-eyebrow">Write</p>
            <a href={`mailto:${SITE.email}`} className="mt-4 block text-sm text-white transition-colors hover:text-ice">
              {SITE.email}
            </a>
            <a href={SITE.phoneHref} className="mt-2 block text-sm text-silver/85 transition-colors hover:text-white">
              {SITE.phone}
            </a>
          </div>
          <div>
            <p className="t-eyebrow">Follow</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-pill inline-flex px-4 py-2 text-sm text-silver transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mt-12 flex flex-col justify-between gap-3 text-xs text-mist md:flex-row">
          <p className="t-meta">© {year} Team Automatons. All rights reserved.</p>
          <p className="t-meta">Built and run by students · PCCOE, Pune</p>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none relative mt-10 select-none overflow-hidden whitespace-nowrap text-center text-[clamp(3rem,13.5vw,13rem)] font-medium uppercase leading-[0.8] tracking-[-0.06em] text-white/[0.05]"
        >
          Team Automatons
        </p>
      </div>
    </footer>
  );
}
