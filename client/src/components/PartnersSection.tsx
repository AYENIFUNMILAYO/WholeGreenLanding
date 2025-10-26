import { DollarSign, GraduationCap, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PartnerFormDialog } from "@/components/PartnerFormDialog";
import { useState } from "react";

const partnershipTypes = [
  {
    icon: DollarSign,
    title: "Funding Partners",
    description: "Sponsor programs, materials, or logistics to help us reach more communities and create lasting impact.",
  },
  {
    icon: GraduationCap,
    title: "Skill Partners",
    description: "Share your expertise by training or mentoring participants in technology, crafts, or professional development.",
  },
  {
    icon: MapPin,
    title: "Community Partners",
    description: "Local leaders and schools who help mobilize participants and connect us with communities in need.",
  },
];

export function PartnersSection() {
  const [showPartnerForm, setShowPartnerForm] = useState(false);

  return (
    <>
      <section className="py-16 sm:py-20 md:py-24 bg-background" data-fade-in>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#053003] mb-4">
              Our Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join us in making a difference through meaningful partnerships
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {partnershipTypes.map((partner, index) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.title}
                  className="text-center p-8 hover-elevate rounded-md transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                  data-testid={`partner-type-${partner.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#d2fec9] mb-6">
                    <Icon className="w-10 h-10 text-[#6f9e05]" />
                  </div>
                  <h3 className="text-xl font-medium text-[#6f9e05] mb-4">
                    {partner.title}
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed mb-6">
                    {partner.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => setShowPartnerForm(true)}
              size="lg"
              className="min-w-[200px]"
              data-testid="button-partner-cta"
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
