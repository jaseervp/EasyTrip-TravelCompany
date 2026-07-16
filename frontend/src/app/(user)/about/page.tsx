import AboutHero from "@/components/user/about/AboutHero";
import OurStory from "@/components/user/about/OurStory";
import MissionVision from "@/components/user/about/MissionVision";
import OurValues from "@/components/user/about/OurValues";
import AboutQuoteImage from "@/components/user/about/AboutQuoteImage";
import AboutCTA from "@/components/user/about/AboutCTA";

export default function AboutPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      <AboutHero />
      <OurStory />
      <MissionVision />
      <OurValues />
      <AboutQuoteImage />
      <AboutCTA />
    </div>
  );
}
