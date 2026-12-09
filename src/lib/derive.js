// Derived, read-only views over the archive data. Nothing here invents
// results: ranks are transcribed from the achievement descriptions.
import { achievements } from "@/data/achievements";
import { SPONSORS, TIER_CONFIG } from "@/data/sponsors";
import { galleryItems } from "@/data/gallery";

// Rank highlights keyed by the exact achievement title (from the source text).
export const RANKS = {
  "ROBOCON 2026": { value: "4", suffix: "th", kind: "AIR" },
  "IRC 2026": { value: "12", suffix: "th", kind: "World Rank" },
  "ROBOCON 2025": { value: "9", suffix: "th", kind: "AIR" },
  "IRC 2025": { value: "19", suffix: "th", kind: "AIR" },
  "ROBOCON 2024": { value: "2", suffix: "nd", kind: "AIR" },
  "ROBOCON 2023": { value: "13", suffix: "th", kind: "AIR" },
  "ROBOCON 2022": { value: "3", suffix: "rd", kind: "AIR" },
  "ROBOCON 2021": { value: "4", suffix: "th", kind: "AIR" },
  "ROBOCON 2020": { value: "4", suffix: "th", kind: "AIR" },
  "ROBOCON 2019": { value: "12", suffix: "th", kind: "AIR" },
  "ROBOCON 2018": { value: "16", suffix: "th", kind: "AIR" },
  "ROBOCON 2017": { value: "16", suffix: "th", kind: "AIR" },
  "ROBOCON 2016": { value: "Wireless", suffix: "", kind: "Charging achieved" },
  "ROBOCON 2015": { value: "21", suffix: "st", kind: "AIR" },
};

/** Flattens the grouped achievement records into one entry per result, newest first. */
export function achievementEntries() {
  const flat = [];
  for (const record of achievements) {
    if (record.items) {
      for (const item of record.items) {
        flat.push({ ...item, year: record.year, key: `${record.year}-${item.title}` });
      }
    } else {
      flat.push({ ...record, key: `${record.year}-${record.title}` });
    }
  }
  return flat.sort((a, b) => Number(b.year) - Number(a.year));
}

/** Flattens every sponsor tier into one list, preserving tier, name, logo and link. */
export function allSponsors() {
  const order = ["title", "platinum", "gold", "silver", "bronze"];
  return order.flatMap((tier) =>
    SPONSORS[tier].map((sponsor) => ({
      ...sponsor,
      tier,
      tierLabel: TIER_CONFIG[tier].label,
    })),
  );
}

const CATEGORY_LABELS = ["Robocon", "IRC", "Team", "Robots"];

function galleryCategory(item) {
  const title = item.title.toLowerCase();
  const text = `${item.title} ${item.description} ${item.image}`.toLowerCase();
  if (/\birc\b/.test(text)) return "IRC";
  if (title.startsWith("team automatons") || /team/.test(item.image.toLowerCase())) return "Team";
  if (/robot|bot|quadruped|steeltoe|r1|r2/.test(text)) return "Robots";
  return "Robocon";
}

/** Gallery items enriched with category, year and a stable id for filtering. */
export function galleryEntries() {
  return galleryItems.map((item, index) => {
    const yearMatch = `${item.title} ${item.image}`.match(/(19|20)\d{2}/);
    return {
      id: `g-${index}`,
      src: item.image,
      title: item.title.trim() || "Team Automatons",
      description: item.description.trim(),
      category: galleryCategory(item),
      year: yearMatch ? yearMatch[0] : "Undated",
    };
  });
}

export { CATEGORY_LABELS };
