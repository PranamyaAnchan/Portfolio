"use client";

export default function About() {
  const stats = [
    { value: "13+", label: "Projects Delivered" },
    { value: "6+", label: "Client Served" },
    { value: "8+", label: "UI/UX Projects" },
    { value: "3+", label: "Book Cover Designed" },
  ];

  return (
    <section id="about" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      {/* Label */}
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">
          About
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Text */}
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] leading-tight mb-8 reveal">
            About
            <br />
            <span className="italic text-[#7c5cfa]">me</span>
          </h2>
          <div className="space-y-5 text-[#1a1a2e]/65 font-body text-base leading-relaxed reveal reveal-delay-1">
            <p>
              I'm Pranamya — a recent Information Science graduate from SDM
              Institute of Technology, Ujire. I care deeply about the
              intersection of design and code, and believe the best digital
              products feel effortless: invisible seams, intuitive flows, and
              micro-moments that delight.
            </p>
            <p>
              From Figma wireframes to React components, I bridge the gap
              between how something looks and how it works. My internship at
              Hindustan Aeronautics Limited gave me hands-on experience building
              enterprise-grade web applications, while my freelance UI/UX design
              work allowed me to collaborate directly with clients, transform
              requirements into intuitive user experiences, and deliver design
              solutions for real-world projects. These experiences sharpened
              both my technical skills and my appreciation for usability under
              real-world constraints.
            </p>
            <p>
              When I'm not pushing pixels, I'm exploring Mangalore's coastline
              or thinking about how to make local travel more accessible through
              thoughtful design.
            </p>
          </div>
          <div className="mt-8 reveal reveal-delay-2">
            <a
              href="mailto:kpranamyaanchan@gmail.com"
              className="inline-flex items-center gap-2 font-body text-sm text-[#7c5cfa] hover-line"
            >
              kpranamyaanchan@gmail.com
              <svg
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
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-5 reveal reveal-delay-2">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white border border-[#ede9ff] rounded-2xl p-7 card-lift"
            >
              <p className="font-display text-5xl font-light text-[#7c5cfa]">
                {s.value}
              </p>
              <p className="font-body text-xs text-[#1a1a2e]/40 tracking-widest uppercase mt-2">
                {s.label}
              </p>
            </div>
          ))}

          {/* Current experience card spanning 2 cols */}
          <div className="col-span-2 bg-white border border-[#ede9ff] rounded-2xl p-7 card-lift">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cfa] animate-pulse" />
              <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase">
                Current Role
              </p>
            </div>
            <p className="font-display text-2xl font-light text-[#1a1a2e]">
              Associate UI/UX Designer
            </p>
            <p className="font-body text-sm text-[#7c5cfa] mt-1">
              Brandquake &nbsp;·&nbsp; Aug 2026 – Present
            </p>
            <p className="font-body text-sm text-[#1a1a2e]/60 leading-relaxed mt-3">
              Designing back-office panels and websites for clients in wealth
              management, IT staffing, dental care, and small retail brands,
              working directly with clients and the development team.
            </p>
          </div>

          {/* Achievement card spanning 2 cols */}
          <div className="col-span-2 bg-[#ede9ff] rounded-2xl p-7 card-lift">
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase mb-2">
              Achievement
            </p>
            <p className="font-body text-sm text-[#1a1a2e]/80 leading-relaxed">
              Consolation Prize · CIDECODE Hackathon
              <br />
              <span className="text-[#1a1a2e]/50 text-xs">
                CCITR × PES University — Blockchain Evidence Tracker
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}