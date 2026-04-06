import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { ImpactStatsSection } from "@/components/home/impact-stats-section";
import { JoinMovementSection } from "@/components/home/join-movement-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ContactSection } from "@/components/home/contact-section";
import { OurMissionSection } from "@/components/home/our-mission-section";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <HowItWorksSection />
      <ImpactStatsSection />
      <OurMissionSection />
      <JoinMovementSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
