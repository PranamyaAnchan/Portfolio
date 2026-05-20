import SectionHeading from "./sectionheading";

const experience = [
  {
    company: "Hindustan Aeronautics Limited (HAL)",
    duration: "Jan 2026 - Apr 2026 (3 months)",
    role: "Web Developement Intern",
    logo: "/hal.png",
  },
];

export default function Experience() {
  return (
    <section className="px-8 md:px-6 md:w-[80%] mx-auto">
      <div className="text-center mb-10">
        <div className="text-xl md:text-3xl">
          <SectionHeading>Experience</SectionHeading>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {experience.map((e, index) => (
          <div
            key={index}
            className="w-[92%] md:w-[60%] border bg-[#E4D9EE]/50 hover:shadow-lg transition rounded-xl p-4 md:p-6"
          >
            {/* Section 1 */}
            <div className="flex items-center gap-3 md:gap-4">
              {/* Logo */}
              <img
                src={e.logo}
                alt="company logo"
                className="w-16 h-16 md:w-22 md:h-22 object-contain"
              />

              {/* Text */}
              <div>
                <h3 className="text-base md:text-xl font-bold text-[#5A467D]">
                  {e.role}
                </h3>
                <p className="text-sm md:text-base text-[#7A659F] font-semibold">
                  {e.company}
                </p>
              </div>
            </div>

            {/* Duration */}
            <p className="text-[#9782B8] mt-2 text-xs md:text-sm">
              {e.duration}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
