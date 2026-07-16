import Hero from "@/components/user/home/Hero";
import DestinationSlider from "@/components/user/home/DestinationSlider";
import Destinations from "@/components/user/home/Destinations";
import PopularDestinations from "@/components/user/home/PopularDestinations";
import TrustBadges from "@/components/user/home/TrustBadges";
import Testimonials from "@/components/user/home/Testimonials";
import EnquireSection from "@/components/user/home/EnquireSection";
import Milestones from "@/components/user/home/Milestones";

export default function Home() {
  return (
    <>
      <Hero />
      <DestinationSlider />
      <Destinations />
      <PopularDestinations />
      <TrustBadges />
      <Testimonials />
      <EnquireSection />
      <Milestones />
      {/* Other sections like Gallery will be added here */}
    </>
  );
}
