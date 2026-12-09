import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import StackCards from "@/components/ui/StackCards";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: "Recruitment",
  description: "How Team Automatons recruits: an aptitude test, a technical and HR interview, and confirmation of selection.",
};

const STEPS = [
  {
    label: "Round 1",
    title: "Aptitude Test",
    description:
      "Aptitude Test consist of logical reasoning and the basic technical ability based on 10th and 12th knowledge.",
  },
  {
    label: "Round 2",
    title: "Technical + HR Interview",
    description:
      "The interview consist of knowing the ability of student and his/her interest in Robotics. In this interview the behaviour and the thinking process of a student is also determined.",
  },
  {
    label: "Final Step",
    title: "Confirmation of Selection",
    description:
      "Confirmation after the two rounds of recruitment process will be shared to your personal contact number.",
  },
];

export default function RecruitmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Recruitment"
        title="Joining the Team"
        lede="Our team constantly needs adequate members to keep the research and development work going at a constant pace. Joining the team helps individuals become a better person with time, gain practical knowledge, explore the newest technology, and enjoy this journey as we make robots for a better tomorrow."
      />

      <section aria-labelledby="process-title" className="px-5 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading index="01" eyebrow="Selection process" title="Three steps to selection." id="process-title">
            The process has two rounds followed by confirmation. Follow each step in order, one card at a time.
          </SectionHeading>
          <div className="mt-16 md:mt-24">
            <StackCards cards={STEPS} ariaLabel="Recruitment process steps" />
          </div>
        </div>
      </section>

      <section aria-labelledby="questions-title" className="px-3 pb-32 pt-10 md:px-6">
        <Reveal className="glass glass-strong glass-edge relative mx-auto max-w-[1400px] overflow-hidden rounded-[3rem] px-6 py-20 text-center md:px-16 md:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(139,127,255,0.14),transparent_70%)]" />
          <p className="t-eyebrow relative">Questions</p>
          <h2 id="questions-title" className="t-h2 relative mx-auto mt-6 max-w-[16ch] text-balance text-white">
            Have a question before you join?
          </h2>
          <p className="t-lede relative mx-auto mt-6 max-w-xl text-balance">
            Reach the team through the contact page. Applications are handled through the team&apos;s own selection rounds.
          </p>
          <div className="relative mt-12 flex justify-center">
            <Link href="/contact" className="btn btn-primary">
              Contact the team
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
