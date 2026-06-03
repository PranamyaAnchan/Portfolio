'use client'
import Link from 'next/link'

const projects = [
  {
    title:    'Namma Kudla',
    subtitle: 'Travel Guide · Figma Prototype',
    desc:     'A travel guide app designed for Mangalore, helping tourists and daily commuters navigate local bus routes, tourist spots, and accommodation. Focused on solving real-world usability challenges.',
    tags:     ['UI/UX', 'Figma', 'Prototyping', 'User Research'],
    status:   'Ongoing',
    type:     'uiux',
    href:     '/project/kudla',
    protoLink: 'https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1',
    caseStudy: '/case_study/kudla',
    accent:   '#7c5cfa',
    num:      '01',
  },
  {
    title:    'GrooveX',
    subtitle: 'Music Recommendation · Figma Prototype',
    desc:     'A mood-based music recommendation app that curates songs based on user mood, preferred genres, and language. Designed with detailed wireframes and interactive prototypes demonstrating full app flow.',
    tags:     ['UI/UX', 'Figma', 'Wireframing', 'Interaction Design'],
    status:   'Completed',
    type:     'uiux',
    href:     '/project/groovex',
    protoLink: 'https://www.figma.com/proto/fuVVaoIsq8Z5P0EKl1dybe/GrooveX?node-id=0-1&t=5bjCEKP5zdio8Qvw-1',
    accent:   '#6b3ef0',
    num:      '02',
  },
  {
    title:    'Wellness Web',
    subtitle: 'Mental Health Awareness · Web App',
    desc:     'A mental health awareness website featuring blog posts and podcast sections covering key topics. Built with vanilla HTML, CSS, and JavaScript with a calming, desktop-first design.',
    tags:     ['HTML', 'CSS', 'JavaScript'],
    status:   'Completed',
    type:     'dev',
    href:     '/project/wellnessweb',
    accent:   '#6b3ef0',
    num:      '03',
  },
  {
    title:    'Blockchain Voting System',
    subtitle: 'Facial Recognition · React.js',
    desc:     'A secure digital voting system leveraging blockchain technology and facial recognition for biometric verification. Contributed to React.js frontend, integrating OpenCV and face_recognition with SQLite.',
    tags:     ['React.js', 'Python', 'OpenCV', 'SQLite', 'Blockchain'],
    status:   'Completed',
    type:     'dev',
    href:     '/project/voting',
    accent:   '#6b3ef0',
    num:      '04',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">Projects</span>
      </div>

      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-16 reveal">
        Things I've<br /><span className="italic text-[#7c5cfa]">made.</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className={`reveal reveal-delay-${(i % 3) + 1} bg-white border border-[#ede9ff] rounded-3xl p-8 card-lift flex flex-col justify-between min-h-[340px] relative overflow-hidden group`}
          >
            {/* Number watermark */}
            <span className="absolute -right-2 -top-3 font-display text-[7rem] font-light text-[#6b3ef0]/[0.07] select-none leading-none">
              {p.num}
            </span>

            <div>
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <span
                    className="inline-block font-mono text-xs px-3 py-1 rounded-full mb-3 tracking-widest uppercase"
                    style={{ background: `${p.accent}15`, color: p.accent }}
                  >
                    {p.status}
                  </span>
                  <h3 className="font-display text-3xl font-light text-[#1a1a2e]">{p.title}</h3>
                  <p className="font-body text-xs text-[#1a1a2e]/40 mt-1 tracking-wide">{p.subtitle}</p>
                </div>
              </div>

              <p className="font-body text-sm text-[#1a1a2e]/60 leading-relaxed mb-6">{p.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2.5 py-1 rounded-full border border-[#ede9ff] text-[#1a1a2e]/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Link
                href={p.href}
                className="inline-flex items-center gap-1.5 font-body text-xs px-5 py-2.5 bg-[#1a1a2e] text-[#fafaf8] rounded-full hover:bg-[#7c5cfa] transition-colors duration-300"
              >
                View Project
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </Link>

              {/* Prototype button — UI/UX only */}
              {p.type === 'uiux' && p.protoLink && (
                <a
                  href={p.protoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-xs px-5 py-2.5 border border-[#ede9ff] text-[#6b3ef0] rounded-full hover:bg-[#ede9ff] transition-colors duration-300"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
                  </svg>
                  View Prototype
                </a>
              )}

              {/* Case study button — Namma Kudla */}
              {p.caseStudy && (
                <Link
                  href={p.caseStudy}
                  className="inline-flex items-center gap-1.5 font-body text-xs px-5 py-2.5 border border-[#ede9ff] text-[#1a1a2e]/60 rounded-full hover:bg-[#ede9ff] hover:text-[#6b3ef0] transition-colors duration-300"
                >
                  Case Study →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
