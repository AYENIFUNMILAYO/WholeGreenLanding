import { Building2, Lightbulb, Handshake, Users, Calendar } from "lucide-react";

const pillars = [
  {
    icon: Building2,
    title: "Community Hubs",
    description: "Creating accessible spaces for learning and growth in underserved areas",
  },
  {
    icon: Lightbulb,
    title: "Skill Empowerment",
    description: "Providing hands-on technology and craft training to unlock potential",
  },
  {
    icon: Handshake,
    title: "Local Partnerships",
    description: "Collaborating with community leaders and organizations for impact",
  },
  {
    icon: Users,
    title: "Mentorship",
    description: "Connecting experienced professionals with aspiring learners",
  },
  {
    icon: Calendar,
    title: "Youth Events",
    description: "Organizing empowerment initiatives like Flipping the Margin",
  },
];

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="py-16 sm:py-20 md:py-24 bg-background"
      data-fade-in
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#053003] mb-4">
            Our Operational Model
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Five pillars that drive our mission to empower communities
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="text-center group hover-elevate p-6 rounded-md transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`pillar-${pillar.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#d2fec9] mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-[#6f9e05]" />
                </div>
                <h3 className="text-lg font-medium text-[#6f9e05] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
