'use client'

const skillGroups = [
  {
    category: 'Design',
    icon: 'ti-vector',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'UI Systems'],
  },
  {
    category: 'Frontend',
    icon: 'ti-code',
    skills: ['HTML & CSS', 'Tailwind CSS', 'JavaScript', 'React.js'],
  },
  {
    category: 'Backend & Database',
    icon: 'ti-database',
    skills: ['SQLite', 'PL/SQL', 'Oracle DB', 'Python'],
  },
]

const tools = ['HTML', 'CSS', 'Tailwind', 'JavaScript', 'React.js', 'Python', 'Figma', 'SQLite', 'PL/SQL', 'Oracle DB']

export default function Skills() {
  return (
    <section id="skills" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">Skills</span>
      </div>

      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-16 reveal">
        What I work<br /><span className="italic text-[#7c5cfa]">with.</span>
      </h2>

      {/* Skill groups */}
      <div className="grid md:grid-cols-3 gap-4 mb-20">
        {skillGroups.map((group, gi) => (
          <div
            key={gi}
            className={`reveal reveal-delay-${gi + 1} bg-white border border-[#ede9ff] rounded-2xl p-6`}
          >
            {/* Card header */}
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#ede9ff]">
              <div className="w-8 h-8 rounded-lg bg-[#f5f3ff] flex items-center justify-center text-[#7c5cfa]">
                <i className={`ti ${group.icon} text-base`} aria-hidden="true" />
              </div>
              <p className="font-body text-sm font-medium text-[#1a1a2e]">{group.category}</p>
            </div>

            {/* Skill list */}
            <ul className="space-y-3">
              {group.skills.map((skill, si) => (
                <li key={si} className="flex items-center gap-2.5 text-sm font-body text-[#1a1a2e]/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cfa] opacity-60 shrink-0" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Tool chips */}
      <div className="reveal reveal-delay-3">
        <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-6">Tech Stack</p>
        <div className="flex flex-wrap gap-2.5">
          {tools.map((tool) => (
            <span
              key={tool}
              className="font-body text-sm px-4 py-2 rounded-full border border-[#ede9ff] bg-white text-[#1a1a2e]/70 hover:bg-[#ede9ff] hover:text-[#6b3ef0] transition-all duration-200 cursor-default"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}