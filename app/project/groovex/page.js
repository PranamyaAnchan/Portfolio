import Link from 'next/link'

export const metadata = {
  title: 'GrooveX — K Pranamya Anchan',
}

export default function GrooveXProject() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      {/* Hero */}
      <div className="bg-[#fafaf8] px-6 md:px-16 pt-28 pb-16 max-w-4xl mx-auto">
        <Link href="/#projects" className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/40 hover:text-[#7c5cfa] transition-colors mb-12">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-7">
          <span className="font-mono text-xs text-[#9880ff] bg-[#ede9ff] px-3 py-1 rounded-full tracking-widest uppercase">Completed · UI/UX</span>
        </div>

        <h1 className="font-display text-7xl md:text-8xl font-light text-[#1a1a2e] leading-[0.9] mb-5">
          Groove<span className="italic text-[#7c5cfa]">X</span>
        </h1>
        <p className="font-display italic text-2xl md:text-3xl text-[#1a1a2e]/40 mb-10 leading-snug">
          "What if finding the perfect song took seconds instead of endless scrolling?"
        </p>

        <a
          href="https://www.figma.com/proto/fuVVaoIsq8Z5P0EKl1dybe/GrooveX?node-id=0-1&t=5bjCEKP5zdio8Qvw-1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
          View Prototype
        </a>
      </div>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6 md:px-16">
        <div className="h-px bg-[#ede9ff]" />
      </div>

      {/* Meta strip */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-[#ede9ff]">
        {[
          { label: 'Tool',     value: 'Figma'             },
          { label: 'Platform',     value: 'Mobile App'        },
          { label: 'Status',   value: 'Completed'         },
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
            GrooveX is a music recommendation prototype designed to simplify how users discover songs by focusing on mood, genre, and language. Unlike traditional music platforms that overwhelm users with endless playlists and complex navigation, GrooveX takes a more intuitive, user-centred approach — allowing users to quickly select how they feel and receive relevant suggestions without unnecessary steps.
          </p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed">
            The concept draws inspiration from apps like Shazam, which seamlessly identify songs and redirect users to Spotify or Apple Music for playback. GrooveX enhances this experience further — first suggesting songs based on user-defined mood and preferences, then directing them to their preferred streaming platform to listen.
          </p>
        </section>

        {/* Insight */}
        <div className="bg-[#ede9ff] rounded-3xl px-8 py-8 relative overflow-hidden">
          <div className="absolute right-6 top-4 font-display text-[8rem] font-light text-[#7c5cfa]/10 leading-none select-none">"</div>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase mb-4">Core Insight</p>
          <p className="font-display italic text-2xl md:text-3xl text-[#1a1a2e]/75 leading-snug max-w-lg">
            Music choices are driven by emotion, not search intent — so the experience should feel natural, fast, and personal.
          </p>
        </div>

        {/* Design Approach */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-5">Design Approach</p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-8">
            Using Figma, I created a clean and modern interface with a focus on minimal design, smooth navigation, and visually engaging mood-based interactions. The layout emphasises clarity and ease of use, ensuring that even first-time users can navigate effortlessly.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: '◈', title: 'Mood-First Flow',      desc: 'Users begin by selecting a mood — not a genre or artist — making the entry point emotional and immediate.' },
              { icon: '◉', title: 'Minimal Interface',    desc: 'A deliberately uncluttered layout prevents decision fatigue and keeps focus on the music experience.' },
              { icon: '◇', title: 'Platform Handoff',     desc: 'Inspired by Shazam, GrooveX hands off to the user\'s preferred streaming app rather than competing with it.' },
            ].map((d) => (
              <div key={d.title} className="bg-white border border-[#ede9ff] rounded-2xl p-6">
                <span className="text-[#7c5cfa] text-xl mb-3 block">{d.icon}</span>
                <p className="font-body text-sm font-medium text-[#1a1a2e] mb-2">{d.title}</p>
                <p className="font-body text-xs text-[#1a1a2e]/55 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech */}
        <section>
          <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-4">Tools Used</p>
          <div className="flex flex-wrap gap-2">
            {['Figma', 'Interactive Prototyping', 'Wireframing'].map((t) => (
              <span key={t} className="font-mono text-xs px-3 py-1.5 border border-[#ede9ff] rounded-full text-[#6b3ef0] bg-white">{t}</span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="bg-[#1a1a2e] rounded-3xl p-8 flex flex-wrap gap-4 items-center justify-between">
          <div>
            <p className="font-display text-2xl font-light text-white mb-1">Ready to see GrooveX?</p>
            <p className="font-body text-sm text-white/40">Interact with the live Figma prototype.</p>
          </div>
          <a
            href="https://www.figma.com/proto/fuVVaoIsq8Z5P0EKl1dybe/GrooveX?node-id=0-1&t=5bjCEKP5zdio8Qvw-1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
            Open Prototype
          </a>
        </div>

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
