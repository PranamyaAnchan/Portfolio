import SectionHeading from "./sectionheading";

const experience = [
  {
    company: "Hindustan Aeronautics Limited (HAL)",
    duration: "Jan 2026 - Apr 2026",
    role: "Web Development Intern",
    mode: "On-site",
    logo: "/hal.png",
    points: [
      "What you worked on — first key responsibility or project",
      "Another achievement or area you contributed to",
    ],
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
            {/* Top row — logo, role, company, duration, mode */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3 md:gap-4">
                <img
                  src={e.logo}
                  alt="company logo"
                  className="w-16 h-16 md:w-22 md:h-22 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-[#5A467D]">
                    {e.role}
                  </h3>
                  <p className="text-xs md:text-base text-[#7A659F] font-semibold">
                    {e.company}
                  </p>
                </div>
              </div>

              {/* Duration + mode badge */}
              <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                <p className="text-[#9782B8] text-xs md:text-sm text-right">
                  {e.duration}
                </p>
                <span className="bg-[#EDE8F5] text-[#7A659F] text-[10px] px-2 py-0.5 rounded-full border border-dashed border-[#CCBBDB]">
                  {e.mode}
                </span>
              </div>
            </div>

            {/* Divider */}
            {/* <div className="border-t-2 border-dashed border-[#CCBBDB] my-4" /> */}

            {/* Bullet points */}
            {/* <ul className="flex flex-col gap-2">
              {e.points.map((pt, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="text-[#CCBBDB] text-sm leading-5 shrink-0">—</span>
                  <span className="text-[#7A659F] text-sm leading-6">{pt}</span>
                </li>
              ))}
            </ul> */}
          </div>
        ))}
      </div>
    </section>
  );
}
