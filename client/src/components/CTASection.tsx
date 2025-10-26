import { Button } from "@/components/ui/button";
import { PartnerFormDialog } from "@/components/PartnerFormDialog";
import { VolunteerFormDialog } from "@/components/VolunteerFormDialog";
import { useState } from "react";

export function CTASection() {
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section className="py-16 sm:py-20 md:py-24 bg-[#d2fec9]/30" data-fade-in>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#053003] mb-12 leading-tight italic">
            "Join us in Flipping the Margin — turning hidden potential into visible
            progress."
          </blockquote>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="min-w-[140px] w-full sm:w-auto"
              data-testid="button-cta-sponsor"
            >
              Sponsor
            </Button>
            <Button
              onClick={() => setShowPartnerForm(true)}
              size="lg"
              className="min-w-[140px] w-full sm:w-auto"
              data-testid="button-cta-partner"
            >
              Partner
            </Button>
            <Button
              onClick={scrollToContact}
              size="lg"
              className="min-w-[140px] w-full sm:w-auto"
              data-testid="button-cta-donate"
            >
              Donate
            </Button>
            <Button
              onClick={() => setShowVolunteerForm(true)}
              size="lg"
              variant="outline"
              className="min-w-[140px] w-full sm:w-auto"
              data-testid="button-cta-volunteer"
            >
              Volunteer
            </Button>
          </div>
        </div>
      </section>

      <PartnerFormDialog open={showPartnerForm} onOpenChange={setShowPartnerForm} />
      <VolunteerFormDialog
        open={showVolunteerForm}
        onOpenChange={setShowVolunteerForm}
      />
    </>
  );
}
