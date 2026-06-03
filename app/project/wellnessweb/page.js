import Link from 'next/link'

export const metadata = {
  title: 'Wellness Web — K Pranamya Anchan',
}

export default function WellnessWebProject() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      {/* Hero */}
      <div className="px-6 md:px-16 pt-28 pb-16 max-w-4xl mx-auto">
        <Link href="/#projects" className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/40 hover:text-[#7c5cfa] transition-colors mb-12">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-7">
          <span className="font-mono text-xs text-[#7c5cfa] bg-[#ede9ff] px-3 py-1 rounded-full tracking-widest uppercase">Completed · Frontend</span>
        </div>

        <h1 className="font-display text-7xl md:text-8xl font-light text-[#1a1a2e] leading-[0.9] mb-5">
          Wellness<br /><span className="italic text-[#7c5cfa]">Web</span>
        </h1>
        <p className="font-display italic text-2xl md:text-3xl text-[#1a1a2e]/40 mb-5 leading-snug max-w-xl">
          "Not everyone who struggles with mental health speaks up — and that silence is where the real problem lies."
        </p>
      </div>

      {/* Meta strip */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-[#ede9ff]">
        {[
          { label: 'Stack',    value: 'HTML, CSS, JS'      },
          { label: 'Type',     value: 'Desktop Website'    },
          { label: 'Status',   value: 'Completed'          },
        ].map((m) => (
          <div key={m.label}>
            <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-1">{m.label}</p>
            <p className="font-body text-sm text-[#1a1a2e]/80">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-20 space-y-16">

        {/* Overview */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-5">Overview</p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-5">
            Wellness Web is a mental health-focused website designed to create a calm, accessible space for users seeking guidance, awareness, and support. Built with both blog and podcast sections, the platform gives users multiple ways to engage with content based on their comfort — whether they prefer reading or listening.
          </p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed">
            The idea stemmed from observing how Gen Z actively acknowledges mental wellness, while many individuals still hesitate to express their struggles. That gap — between awareness and expression — pointed to a need for a safe, approachable resource that meets people where they are.
          </p>
        </section>

        {/* Insight */}
        <div className="bg-[#ede9ff] rounded-3xl px-8 py-8 relative overflow-hidden">
          <div className="absolute right-6 top-4 font-display text-[8rem] font-light text-[#7c5cfa]/10 leading-none select-none">"</div>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase mb-4">Design Philosophy</p>
          <p className="font-display italic text-2xl md:text-3xl text-[#1a1a2e]/75 leading-snug max-w-lg">
            Design can go beyond visuals — it can create safe, supportive digital spaces that make people feel less alone.
          </p>
        </div>

        {/* Design decisions */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-5">Design Decisions</p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: '◈', title: 'Pastel Lavender Palette',   desc: 'Soft tones were chosen deliberately to evoke calm and emotional comfort — not clinical sterility, not cheerful distraction.' },
              { icon: '◉', title: 'Dual-Format Content',       desc: 'Blog posts for those who prefer to read and a podcast section for those who prefer to listen — reducing barriers to engagement.' },
              { icon: '◇', title: 'Minimal, Scannable Layout', desc: 'Especially important for sensitive topics: users shouldn\'t feel overwhelmed by the interface when they\'re already in a vulnerable headspace.' },
              { icon: '◈', title: 'Desktop-First Approach',    desc: 'Designed primarily for focused desktop sessions — longer-form reading and listening that benefit from a larger, distraction-free canvas.' },
            ].map((d) => (
              <div key={d.title} className="bg-white border border-[#ede9ff] rounded-2xl p-6">
                <span className="text-[#7c5cfa] text-xl mb-3 block">{d.icon}</span>
                <p className="font-body text-sm font-medium text-[#1a1a2e] mb-2">{d.title}</p>
                <p className="font-body text-xs text-[#1a1a2e]/55 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section>
          <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-4">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {['HTML5', 'CSS3', 'JavaScript'].map((t) => (
              <span key={t} className="font-mono text-xs px-3 py-1.5 border border-[#ede9ff] rounded-full text-[#6b3ef0] bg-white">{t}</span>
            ))}
          </div>
        </section>

        <div className="pt-4 border-t border-[#ede9ff]">
          <Link href="/#projects" className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/40 hover:text-[#7c5cfa] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back to Projects
          </Link>
        </div>
      </div>
    </main>
  )
}
