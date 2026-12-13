'use client'
import Link from 'next/link'

const FIGMA = 'https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1'

const highlights = [
  { label: 'Problem',  text: 'Tourists and commuters struggle to identify the right local buses and find relevant spots in Mangalore.' },
  { label: 'Approach', text: 'User-centred Figma prototype with focus on route clarity, progressive disclosure, and local context.' },
  { label: 'Outcome',  text: 'An intuitive travel guide system covering bus routes, accommodation, and curated tourist experiences.' },
]

export default function CaseStudy() {
  return (
    <section id="casestudy" className="py-14 md:py-20 px-6 md:px-10 max-w-7xl mx-auto">
      <p className="font-body text-sm text-[#6b3ef0] mb-4 reveal">Case study</p>
      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-10 leading-[1.05] reveal">
        A closer look
      </h2>

      <div className="reveal relative bg-[#1a1a2e] text-[#f3f0ff] rounded-[2rem] overflow-hidden px-8 md:px-12 py-10 md:py-14">
        {/* Background glow */}
        <div
          className="absolute -top-24 -right-20 w-96 h-96 rounded-full opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #7c5cfa, transparent)' }}
        />

        <div className="relative z-10 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          {/* Left */}
          <div>
            <span className="inline-block font-body text-xs px-3 py-1 rounded-full bg-[#7c5cfa] text-white mb-5">
              Ongoing
            </span>
            <h3 className="font-display text-5xl md:text-6xl font-light leading-none">Namma Kudla</h3>
            <p className="font-body text-sm text-[#b8aaff] mt-3 mb-6">Travel guide · UI/UX · Figma</p>
            <p className="font-body text-base text-white/65 leading-relaxed">
              Mangalore&apos;s local transport is confusing for outsiders and even regular commuters.
              Namma Kudla is a thoughtful travel companion designed to simplify navigation of the city&apos;s
              bus network, surface hidden tourist gems, and make finding accommodation effortless.
            </p>
          </div>

          {/* Right */}
          <div className="space-y-4">
            {highlights.map((item) => (
              <div key={item.label} className="bg-white/[0.05] rounded-2xl px-6 py-4 border border-white/10">
                <p className="font-body text-sm text-[#b8aaff] mb-1">{item.label}</p>
                <p className="font-body text-sm text-white/70 leading-relaxed">{item.text}</p>
              </div>
            ))}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/case_study/kudla"
                className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors duration-300"
              >
                Read full case study
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </Link>
              <a
                href={FIGMA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 border border-white/25 text-white/85 rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" />
                </svg>
                View prototype
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}