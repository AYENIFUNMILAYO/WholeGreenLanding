import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const profiles = [
  {
    name: "Funmilayo Ayeni",
    title: "Founder & Executive Director",
    bio: "A visionary leader passionate about creating opportunities for underserved communities through innovation, training, and creative empowerment.",
    initials: "FA",
  },
  {
    name: "Director of Events",
    title: "Director of Events",
    bio: "Dedicated to organizing impactful community events that bring people together, foster learning, and create lasting change in underserved communities.",
    initials: "DE",
  },
];

export function ProfilesSection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-background" data-fade-in>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#053003] mb-4">
            Our Leadership
          </h2>
          <p className="text-lg text-gray-600">
            Meet the dedicated team behind Wholegreen Foundation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {profiles.map((profile, index) => (
            <div
              key={profile.name}
              className="text-center p-8 hover-elevate rounded-md transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`profile-${profile.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Avatar className="w-32 h-32 mx-auto mb-6 ring-4 ring-[#d2fec9]">
                <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-semibold">
                  {profile.initials}
                </AvatarFallback>
              </Avatar>
              <h3 className="text-2xl font-semibold text-[#053003] mb-2">
                {profile.name}
              </h3>
              <p className="text-base text-[#6f9e05] font-medium mb-4">
                {profile.title}
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                {profile.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
