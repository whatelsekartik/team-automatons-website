import PageHeader from "@/components/ui/PageHeader";
import GalleryArchive from "@/components/gallery/GalleryArchive";
import HorizontalGallery from "@/components/gallery/HorizontalGallery";
import { galleryEntries, CATEGORY_LABELS } from "@/lib/derive";

export const metadata = {
  title: "Gallery",
  description: "Archive of Team Automatons photographs: Robocon, IRC, team and robots.",
};

// Curated featured frames for the horizontal runway (indices into galleryEntries()).
const FEATURED_INDICES = [2, 29, 0, 17, 30, 13, 33];

export default function GalleryPage() {
  const items = galleryEntries();
  const featured = FEATURED_INDICES.map((index) => items[index]).filter(Boolean);
  const years = [...new Set(items.map((item) => item.year))].sort((a, b) => {
    if (a === "Undated") return 1;
    if (b === "Undated") return -1;
    return Number(b) - Number(a);
  });

  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="Photographs from the team's history."
        lede="Robocon, IRC, team and robot photographs. Filter by competition or year, open any frame in the viewer, and use arrow keys or swipe to move through the archive."
      />
      <HorizontalGallery items={featured} />
      <section className="px-5 pb-32 pt-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <GalleryArchive items={items} categories={CATEGORY_LABELS} years={years} />
        </div>
      </section>
    </>
  );
}
