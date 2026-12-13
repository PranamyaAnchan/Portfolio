'use client'

const skillGroups = [
  {
    category: 'Design',
    icon: 'ti-vector',
    text: 'Wireframes to polished, high-fidelity screens, with prototypes and consistent component systems.',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'UI Systems'],
  },
  {
    category: 'Frontend',
    icon: 'ti-code',
    text: 'Responsive interfaces built with the tools I design in, so designs ship the way they were drawn.',
    skills: ['HTML & CSS', 'Tailwind CSS', 'JavaScript', 'React.js'],
  },
  {
    category: 'Backend & Database',
    icon: 'ti-database',
    text: 'Enough backend to build and connect real data to the screens I design.',
    skills: ['SQLite', 'PL/SQL', 'Oracle DB', 'Python'],
  },
]

const tools = ['HTML', 'CSS', 'Tailwind', 'JavaScript', 'React.js', 'Python', 'Figma', 'SQLite', 'PL/SQL', 'Oracle DB']

export default function Skills() {
  return (
    <section id="skills" className="py-14 md:py-20 px-6 md:px-10 max-w-7xl mx-auto">
      <p className="font-body text-sm text-[#6b3ef0] mb-4 reveal">Expertise</p>
      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-10 max-w-2xl leading-[1.05] reveal">
        I&apos;m skilled in the tools that matter.
      </h2>

      <div className="grid md:grid-cols-3 gap-4 mb-12">
        {skillGroups.map((group, gi) => (
          <div
            key={group.category}
            className={`reveal reveal-delay-${gi + 1} bg-[#f3f0ff] border border-[#cbc1f6] rounded-3xl p-8 card-lift`}
          >
            <div className="w-11 h-11 rounded-2xl bg-[#7c5cfa] flex items-center justify-center text-white mb-6">
              <i className={`ti ${group.icon} text-xl`} aria-hidden="true" />
            </div>
            <h3 className="font-display text-3xl font-light text-[#1a1a2e] mb-3">{group.category}</h3>
            <p className="font-body text-sm text-[#1a1a2e]/60 leading-relaxed mb-6">{group.text}</p>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="font-body text-xs px-3 py-1.5 rounded-full bg-[#e2dbfc] text-[#1a1a2e]/80"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="reveal">
        <p className="font-body text-sm text-[#1a1a2e]/55 mb-5">Tech stack</p>
        <div className="flex flex-wrap gap-2.5">
          {tools.map((tool) => (
            <span
              key={tool}
              className="font-body text-sm px-4 py-2 rounded-full border border-[#1a1a2e]/20 text-[#1a1a2e]/80 hover:bg-[#1a1a2e] hover:text-[#f3f0ff] transition-colors duration-200 cursor-default"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}