import { Mail, MapPin, Phone } from "lucide-react";
import LinkedinIcon from "@/components/ui/LinkedinIcon";
import PageHeader from "@/components/ui/PageHeader";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { facultyCoordinators, leadership } from "@/data/contacts";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Contact Team Automatons at PCCOE, Pune: faculty coordinators, student leadership, address, phone and a contact form.",
};

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.273180556708!2d73.75940707595306!3d18.651728382467364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9e76c8fa205%3A0x1b210131915734fd!2sInnovation%20Centre!5e0!3m2!1sen!2sin!4v1709623849500!5m2!1sen!2sin";

function PersonCard({ person }) {
  return (
    <article className="group glass glass-edge glass-sheen-hover flex h-full flex-col gap-5 rounded-[2rem] p-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-graphite-2">
        <Photo
          src={person.avatarUrl}
          alt={`Portrait of ${person.name.trim()}`}
          fallback={null}
          transform="w_700"
          position="center 25%"
          sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
          imgClassName="group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3">
        <h3 className="t-h3 text-white">{person.name.trim()}</h3>
        <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ice/90">{person.title.trim()}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          <a
            href={person.email}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-glass h-10 px-4 text-[0.84rem]"
          >
            <Mail aria-hidden="true" className="size-4" />
            Email {person.name.trim().split(" ")[0]}
          </a>
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-glass h-10 px-4 text-[0.84rem]"
          >
            <LinkedinIcon className="size-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </article>
  );
}

const INFO = [
  { icon: MapPin, label: "Visit us", value: SITE.address },
  { icon: Mail, label: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Call us", value: SITE.phone, href: SITE.phoneHref },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Feel free to contact us."
        lede="We are always open to discussing new projects, creative ideas or opportunities to be part of your visions."
      />

      <section aria-labelledby="faculty-title" className="px-5 pb-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading index="01" eyebrow="Faculty coordinators" title="Guided by faculty." id="faculty-title" />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2" step={0.12}>
            {facultyCoordinators.map((person) => (
              <StaggerItem key={person.name}>
                <PersonCard person={person} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="leadership-title" className="px-5 pb-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading index="02" eyebrow="Student leadership" title="Leading the team." id="leadership-title" />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3" step={0.1}>
            {leadership.map((person) => (
              <StaggerItem key={person.name}>
                <PersonCard person={person} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="write-title" className="px-5 pb-32 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <p className="t-eyebrow">Get in touch</p>
              <h2 id="write-title" className="t-h2 mt-5 text-white">
                Write, call or visit.
              </h2>
            </Reveal>

            <Stagger className="space-y-4" step={0.1}>
              {INFO.map((item) => {
                const Icon = item.icon;
                const body = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/12">
                      <Icon aria-hidden="true" className="size-4.5 text-ice" strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="t-eyebrow block text-[0.64rem]">{item.label}</span>
                      <span className="mt-2 block text-[0.98rem] leading-relaxed text-silver break-words">{item.value}</span>
                    </span>
                  </>
                );
                return (
                  <StaggerItem key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="glass glass-edge group flex items-start gap-5 rounded-[1.75rem] p-6 transition-transform duration-700 ease-expo hover:-translate-y-0.5"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="glass glass-edge flex items-start gap-5 rounded-[1.75rem] p-6">{body}</div>
                    )}
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal className="glass glass-edge relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <iframe
                title="Map showing the Innovation Centre, PCCOE, Nigdi, Pune"
                src={MAP_SRC}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 opacity-90 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)]"
              />
            </Reveal>
          </div>

          <Reveal className="glass glass-strong glass-edge rounded-[2.5rem] p-6 md:p-12 lg:col-span-7">
            <p className="t-eyebrow">Send a message</p>
            <h2 className="t-h3 mt-4 text-white">Tell us what you have in mind.</h2>
            <div className="mt-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
