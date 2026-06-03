'use client'

const socials = [
  {
    label: 'Email',
    value: 'kpranamyaanchan@gmail.com',
    href:  'mailto:kpranamyaanchan@gmail.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'k-pranamya-anchan-9340a6356',
    href:  'https://www.linkedin.com/in/k-pranamya-anchan-9340a6356',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'Portfolio',
    value: 'k-pranamya-anchan.vercel.app',
    href:  'https://k-pranamya-anchan.vercel.app',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">Contact</span>
      </div>

      <div className="grid md:grid-cols-2 gap-14 items-start">
        {/* Left */}
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] leading-tight mb-6 reveal">
            Let's build<br />
            <span className="italic text-[#7c5cfa]">something together.</span>
          </h2>
          <p className="font-body text-base text-[#1a1a2e]/55 leading-relaxed mb-8 reveal reveal-delay-1">
            I'm currently open to new opportunities — whether it's a full-time role, 
            freelance project, or just a good design conversation. My inbox is always open.
          </p>
          <a
            href="mailto:kpranamyaanchan@gmail.com"
            className="reveal reveal-delay-2 inline-flex items-center gap-2 font-body text-sm px-7 py-3.5 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-all duration-300"
          >
            Say Hello
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>

        {/* Right — links */}
        <div className="space-y-4 reveal reveal-delay-2">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target={s.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="flex items-center gap-5 bg-white border border-[#ede9ff] rounded-2xl px-6 py-5 card-lift group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#ede9ff] flex items-center justify-center text-[#7c5cfa] flex-shrink-0 group-hover:bg-[#7c5cfa] group-hover:text-white transition-all duration-300">
                {s.icon}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#1a1a2e]/40 tracking-widest uppercase">{s.label}</p>
                <p className="font-body text-sm text-[#1a1a2e]/80 truncate mt-0.5 hover-line">{s.value}</p>
              </div>
              <svg className="ml-auto text-[#7c5cfa] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          ))}

          {/* Location badge */}
          <div className="flex items-center gap-3 px-6 py-4 bg-[#ede9ff] rounded-2xl">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c5cfa" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="font-body text-sm text-[#6b3ef0]">Mangalore, Karnataka, India</span>
          </div>
        </div>
      </div>
    </section>
  )
}
