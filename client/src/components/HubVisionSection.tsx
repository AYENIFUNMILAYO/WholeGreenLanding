import hubImage from "@assets/generated_images/Community_incubation_hub_vision_3e9e8253.png";
import { Button } from "@/components/ui/button";

export function HubVisionSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#d2fec9]/20" data-fade-in>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#053003] mb-4">
            Community Incubation Hub
          </h2>
          <p className="text-lg text-[#6f9e05] font-medium">
            Our Long-Term Vision
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
          <div className="md:col-span-3">
            <img
              src={hubImage}
              alt="Community Incubation Hub Vision"
              className="w-full h-auto rounded-md shadow-lg"
            />
          </div>

          <div className="md:col-span-2 space-y-6">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              We envision a permanent training hub in{" "}
              <span className="font-semibold text-[#053003]">Ise-Ekiti</span> — a
              creative, eco-friendly space for continuous tech and craft
              empowerment.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              This hub will serve as a beacon of innovation, providing ongoing
              mentorship, training programs, and opportunities for community
              members to transform their lives.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              <span className="font-semibold text-[#6f9e05]">
                Be part of this dream.
              </span>{" "}
              Reach out to learn how you can help us build this transformative
              space.
            </p>
            <Button
              onClick={scrollToContact}
              size="lg"
              className="mt-4"
              data-testid="button-hub-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
