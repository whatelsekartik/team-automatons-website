import HomeHero from "@/components/home/HomeHero";
import ZoomPortal from "@/components/home/ZoomPortal";
import Identity from "@/components/home/Identity";
import Competitions from "@/components/home/Competitions";
import VisionMission from "@/components/home/VisionMission";
import AchievementsPreview from "@/components/home/AchievementsPreview";
import SponsorsRail from "@/components/home/SponsorsRail";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "Team Automatons | PCCOE",
  description:
    "Team Automatons: the robotics research and development team of Pimpri Chinchwad College of Engineering, Pune, competing in ABU Robocon and the International Rover Challenge.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ZoomPortal />
      <Identity />
      <Competitions />
      <VisionMission />
      <AchievementsPreview />
      <SponsorsRail />
      <FinalCta />
    </>
  );
}
