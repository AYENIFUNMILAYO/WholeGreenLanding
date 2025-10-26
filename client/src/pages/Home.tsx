import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MissionSection } from "@/components/MissionSection";
import { PillarsSection } from "@/components/PillarsSection";
import { YouthEventSection } from "@/components/YouthEventSection";
import { PartnersSection } from "@/components/PartnersSection";
import { HubVisionSection } from "@/components/HubVisionSection";
import { ProfilesSection } from "@/components/ProfilesSection";
import { CTASection } from "@/components/CTASection";
import { ContactSection } from "@/components/ContactSection";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("[data-fade-in]");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.85;
        if (isVisible && !section.classList.contains("fade-in-visible")) {
          section.classList.add("fade-in-visible");
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <MissionSection />
      <PillarsSection />
      <YouthEventSection />
      <PartnersSection />
      <HubVisionSection />
      <ProfilesSection />
      <CTASection />
      <ContactSection />
    </div>
  );
}
