import PageHeader from "@/components/ui/PageHeader";
import ActivityArchive from "@/components/activities/ActivityArchive";
import { exhibitions } from "@/data/exhibitions";
import { workshops } from "@/data/workshops";

export const metadata = {
  title: "Workshops & Exhibitions",
  description: "Exhibitions and workshops run or attended by Team Automatons.",
};

export default function WorkshopsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Activities · Workshops & exhibitions"
        title="Taking robotics out of the lab."
        lede="Five exhibitions and nine workshops. Each entry keeps the team's own description and the photographs that were published with it."
        meta={`${exhibitions.length} exhibitions · ${workshops.length} workshops`}
      />
      <section className="px-5 pb-32 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <ActivityArchive exhibitions={exhibitions} workshops={workshops} />
        </div>
      </section>
    </>
  );
}
