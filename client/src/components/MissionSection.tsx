export function MissionSection() {
  return (
    <section
      id="mission"
      className="py-16 sm:py-20 md:py-24 bg-[#d2fec9]/20"
      data-fade-in
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#053003] mb-8 leading-tight">
          Our Mission
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
          Bridge the gap between potential and opportunity through technology and
          craft training, ensuring that no one ever has to say,{" "}
          <span className="font-semibold text-[#053003] italic">
            "I had no one to help me."
          </span>
        </p>
      </div>
    </section>
  );
}
