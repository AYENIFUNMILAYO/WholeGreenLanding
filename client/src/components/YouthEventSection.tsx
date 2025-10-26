const fundingNeeds = [
  { item: "Event Hall & Decoration", amount: "₦400,000" },
  { item: "Logistics for 4 Speakers", amount: "₦200,000" },
  { item: "Refreshment", amount: "₦150,000" },
  { item: "Equipment Support", amount: "In-kind sponsorship" },
];

export function YouthEventSection() {
  return (
    <section
      id="youth-event"
      className="py-16 sm:py-20 md:py-24 bg-accent/30"
      data-fade-in
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#053003] mb-4">
            Flipping the Margin
          </h2>
          <p className="text-lg text-[#6f9e05] font-medium">
            Youth Empowerment Initiative 2025
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
              <span className="font-semibold text-[#053003]">
                Flipping the Margin
              </span>{" "}
              is Wholegreen Foundation's 2025 empowerment initiative, focused on
              equipping young people with purpose, digital and craft skills, and
              direction for the future.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              This transformative event brings together youth from underserved
              communities, providing them with practical skills, mentorship, and
              the tools they need to turn their potential into progress.
            </p>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-medium text-[#6f9e05] mb-6">
              Funding Needs
            </h3>
            <div className="space-y-1">
              {fundingNeeds.map((need, index) => (
                <div
                  key={need.item}
                  className={`flex justify-between items-center py-4 px-4 sm:px-6 ${
                    index % 2 === 0 ? "bg-white/50" : "bg-transparent"
                  }`}
                  data-testid={`funding-item-${index}`}
                >
                  <span className="text-sm sm:text-base text-gray-700 font-medium">
                    {need.item}
                  </span>
                  <span className="text-sm sm:text-base text-[#053003] font-semibold">
                    {need.amount}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-6 italic">
              Every contribution helps us empower more young people to discover
              their potential
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
