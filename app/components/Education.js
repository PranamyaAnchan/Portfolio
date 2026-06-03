"use client";

const education = [
  {
    degree: "Bachelors in Information Science & Engineering",
    school: "SDM Institute of Technology, Ujire, India",
    period: "2022 – 2026",
    grade: "CGPA 8.31",
  },
  {
    degree: "Pre-University College (PCMC)",
    school: "SDM PU College, Ujire, India",
    period: "2020 – 2022",
    grade: "79.83%",
  },
  {
    degree: "Secondary Education (SSLC)",
    school: "SVS English Medium School, Bantwal, India",
    period: "2019 – 2020",
    grade: "92.16%",
  },
];

const certs = [
  {
    name: "Figma Bootcamp",
    link: "https://drive.google.com/file/d/1pj6mxNb6mD5dLmbJ5gBpGaE6rproVZSY/view?usp=drive_link",
  },
  {
    name: "Introduction to Python",
    link: "https://drive.google.com/file/d/1ACFTQgDLj-6hc1Z1NJDpIApyxGIln54u/view?usp=drivesdk",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">
          Education
        </span>
      </div>

      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-16 reveal">
        Where I<br />
        <span className="italic text-[#7c5cfa]">learned.</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Timeline */}
        <div className="space-y-0 relative">
          {/* Vertical line */}
          <div className="absolute left-3 top-4 bottom-4 w-px bg-[#ede9ff]" />

          {education.map((ed, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} relative pl-10 pb-10 last:pb-0`}
            >
              {/* Dot */}
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-[#7c5cfa] bg-[#fafaf8] flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#7c5cfa]" />
              </div>

              <span className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest">
                {ed.period}
              </span>
              <h3 className="font-display text-2xl font-light text-[#1a1a2e] mt-1 leading-tight">
                {ed.degree}
              </h3>
              <p className="font-body text-sm text-[#7c5cfa] mt-1">
                {ed.school}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="font-mono text-xs bg-[#ede9ff] text-[#6b3ef0] px-3 py-1 rounded-full">
                  {ed.grade}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Certificates */}
        <div className="reveal reveal-delay-2">
          <p className="font-mono text-xs text-[#1a1a2e]/40 tracking-widest uppercase mb-6">
            Certificates
          </p>
          <div className="space-y-4">
            {certs.map((c, i) => (
              <a
                key={i}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white border border-[#ede9ff] rounded-2xl px-6 py-5 card-lift group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#ede9ff] flex items-center justify-center">
                    <svg
                      className="text-[#7c5cfa]"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="font-body text-sm text-[#1a1a2e]/80">
                    {c.name}
                  </span>
                </div>
                <svg
                  className="text-[#7c5cfa] opacity-0 group-hover:opacity-100 transition-opacity"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
