'use client'
import Link from 'next/link'

export default function CaseStudy() {
  return (
    <section id="casestudy" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">Case Study</span>
      </div>

      <div className="reveal">
        <div className="relative bg-[#1a1a2e] rounded-3xl overflow-hidden px-8 md:px-14 py-14 md:py-20">
          {/* Background blobs */}
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #7c5cfa, transparent)' }} />
          <div className="absolute -bottom-16 -left-10 w-60 h-60 rounded-full opacity-10 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #b8aaff, transparent)' }} />

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <span className="inline-block font-mono text-xs text-[#b8aaff] bg-white/10 px-3 py-1 rounded-full tracking-widest uppercase mb-5">
                Featured Case Study
              </span>
              <h2 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-4">
                Namma<br /><span className="italic text-[#b8aaff]">Kudla</span>
              </h2>
              <p className="font-body text-sm text-white/50 tracking-wide mb-6">
                Travel Guide · UI/UX · Figma · Ongoing
              </p>
              <p className="font-body text-base text-white/65 leading-relaxed">
                Mangalore's local transport is confusing for outsiders and even regular commuters. 
                Namma Kudla is a thoughtful travel companion designed to simplify navigation of the city's 
                bus network, surface hidden tourist gems, and make finding accommodation effortless.
              </p>
            </div>

            {/* Right — highlights */}
            <div className="space-y-5">
              {[
                { label: 'Problem',  text: 'Tourists and commuters struggle to identify the right local buses and find relevant spots in Mangalore.' },
                { label: 'Approach', text: 'User-centred Figma prototype with focus on route clarity, progressive disclosure, and local context.' },
                { label: 'Outcome',  text: 'An intuitive travel guide system covering bus routes, accommodation, and curated tourist experiences.' },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 backdrop-blur rounded-2xl px-6 py-5 border border-white/10">
                  <p className="font-mono text-xs text-[#b8aaff] tracking-widest uppercase mb-1">{item.label}</p>
                  <p className="font-body text-sm text-white/70 leading-relaxed">{item.text}</p>
                </div>
              ))}

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/case_study/kudla"
                  className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors duration-300"
                >
                  Read Full Case Study
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </Link>
                <a
                  href="https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 border border-white/20 text-white/80 rounded-full hover:bg-white/10 transition-colors duration-300"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
                  </svg>
                  View Prototype
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
