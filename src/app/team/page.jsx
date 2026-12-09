import PageHeader from "@/components/ui/PageHeader";
import TeamExplorer from "@/components/team/TeamExplorer";

export const metadata = {
  title: "Our Team",
  description: "Team Automatons members, season by season.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our team"
        title="The people behind every robot."
        lede="Travel the timeline season by season. Each season lists the members whose records have been published, with their roles and contact links."
      />
      <section className="px-5 pb-32 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <TeamExplorer />
        </div>
      </section>
    </>
  );
}
