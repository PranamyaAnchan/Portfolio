'use client'

const experiences = [
  {
  role:    'Associate UI/UX Designer',
  company: 'Brandquake',
  period:  'Aug 2026 – Present',
  type:    'Current Role',
  points: [
    'Designed 50+ screens for the back-office panel of a wealth management platform.',
    'Designed the marketing website for a US-based IT staffing company (10+ screens); the designs are live.',
    'Redesigning a dental clinic website, and designing for a dog spa, a home bakery, and a clothing brand.',
    'Work directly with clients and coordinate with the development team to take designs from brief to build.',
  ],
},
  {
    role:    'UI/UX Designer',
    company: 'MINDORIGIN Technologies Private Limited',
    period:  'Jun 2026',
    type:    'Freelance',
    points: [
      'Designed 5 UI/UX screens for the dashboard and reports module of a fintech stock trading application, collaborating with a Lead UI/UX Designer.',
      'Created data visualization components including pie charts, graphs, and tables to present financial data in a clear, user-friendly format.',
      'Built high-fidelity screens in Figma, maintaining consistency with existing design system and UI component library.',
    ],
  },
  {
    role:    'Web Development Intern',
    company: 'Hindustan Aeronautics Limited',
    period:  'Jan 2026 – Apr 2026',
    type:    'Internship',
    points: [
      'Contributed to building a web application using TypeScript and Python with Oracle for database operations.',
      'Maintained and enhanced the web application using ASP.NET WebForms.',
      'Designed and implemented frontend interfaces including login systems and dashboard pages.',
      'Collaborated in a team environment to develop and enhance features, ensuring smooth functionality.',
      'Improved UI behaviour for a stable and user-friendly enterprise experience.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">Experience</span>
      </div>

      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-16 reveal">
        Where I've<br /><span className="italic text-[#7c5cfa]">worked.</span>
      </h2>

      <div className="space-y-10">
        {experiences.map((exp, i) => (
          <div
            key={i}
            className={`reveal reveal-delay-${i + 1} relative bg-white border border-[#ede9ff] rounded-3xl p-8 md:p-10 card-lift overflow-hidden`}
          >
            {/* Accent blob */}
            <div
              className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-[0.06] pointer-events-none"
              style={{ background: 'radial-gradient(circle, #7c5cfa, transparent)' }}
            />

            <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
              <div>
                <span className="inline-block font-mono text-xs text-[#7c5cfa] bg-[#ede9ff] px-3 py-1 rounded-full tracking-widest uppercase mb-3">
                  {exp.type}
                </span>
                <h3 className="font-display text-3xl font-light text-[#1a1a2e]">{exp.role}</h3>
                <p className="font-body text-base text-[#7c5cfa] mt-1">{exp.company}</p>
              </div>
              <span className="font-mono text-xs text-[#1a1a2e]/40 bg-[#fafaf8] border border-[#ede9ff] px-4 py-2 rounded-full">
                {exp.period}
              </span>
            </div>

            <ul className="space-y-3">
              {exp.points.map((pt, pi) => (
                <li key={pi} className="dot-accent font-body text-sm text-[#1a1a2e]/65 leading-relaxed">
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
