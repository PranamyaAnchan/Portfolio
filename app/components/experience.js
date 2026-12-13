'use client'

const experiences = [
  {
    role:    'Associate UI/UX Designer',
    company: 'Brandquake',
    period:  'Aug 2026 – Present',
    type:    'Current role',
    current: true,
  },
  {
    role:    'UI/UX Designer',
    company: 'MINDORIGIN Technologies Private Limited',
    period:  'Jun 2026',
    type:    'Freelance',
  },
  {
    role:    'Web Development Intern',
    company: 'Hindustan Aeronautics Limited',
    period:  'Jan 2026 – Apr 2026',
    type:    'Internship',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20 px-6 md:px-10 max-w-7xl mx-auto">
      <p className="font-body text-sm text-[#6b3ef0] mb-4 reveal">Experience</p>
      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-10 leading-[1.05] reveal">
        Where I&apos;ve worked
      </h2>

      <div className="space-y-4">
        {experiences.map((exp, i) => {
          const dark = exp.current
          return (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} grid md:grid-cols-[1fr_auto] gap-4 md:gap-10 items-center rounded-3xl px-8 md:px-10 py-8 ${
                dark
                  ? 'bg-[#1a1a2e] text-[#f3f0ff]'
                  : 'bg-[#f3f0ff] border border-[#cbc1f6] text-[#1a1a2e]'
              }`}
            >
              <div>
                <h3 className="font-display text-3xl md:text-4xl font-light leading-tight">
                  {exp.role}
                </h3>
                <p className={`font-body text-base mt-1 ${dark ? 'text-[#b8aaff]' : 'text-[#6b3ef0]'}`}>
                  {exp.company}
                </p>
              </div>

              <div className="flex flex-wrap md:flex-col md:items-end gap-3 md:gap-2">
                <span
                  className={`font-body text-xs px-3 py-1 rounded-full ${
                    dark ? 'bg-[#7c5cfa] text-white' : 'bg-[#e2dbfc] text-[#6b3ef0]'
                  }`}
                >
                  {exp.type}
                </span>
                <span className={`font-body text-sm ${dark ? 'text-white/60' : 'text-[#1a1a2e]/60'}`}>
                  {exp.period}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}