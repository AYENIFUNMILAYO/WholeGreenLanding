import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Community_empowerment_training_session_9deac00f.png";
import { PartnerFormDialog } from "@/components/PartnerFormDialog";
import { useState } from "react";

export function HeroSection() {
  const [showPartnerForm, setShowPartnerForm] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section className="relative h-[85vh] min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#053003]/60 via-[#053003]/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Wholegreen Foundation
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/95 mb-8 font-medium">
            Empowering the Underserved, One Skill at a Time
          </p>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-12 max-w-3xl mx-auto">
            Bridging the gap between potential and opportunity through technology
            and craft training
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground backdrop-blur-sm w-full sm:w-auto min-w-[160px]"
              data-testid="button-hero-join"
            >
              Join Us
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              className="bg-primary/90 hover:bg-primary backdrop-blur-sm w-full sm:w-auto min-w-[160px]"
              data-testid="button-hero-donate"
            >
              Donate
            </Button>
            <Button
              onClick={() => setShowPartnerForm(true)}
              variant="outline"
              size="lg"
              className="bg-white/10 border-white/40 text-white hover:bg-white/20 backdrop-blur-md w-full sm:w-auto min-w-[160px]"
              data-testid="button-hero-partner"
            >
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      <PartnerFormDialog open={showPartnerForm} onOpenChange={setShowPartnerForm} />
    </>
  );
}
