
'use client'

const EMAIL = 'kpranamyaanchan@gmail.com'

const socials = [
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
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
    href: 'https://www.linkedin.com/in/k-pranamya-anchan-9340a6356',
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
    href: 'https://k-pranamya-anchan.vercel.app',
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
    <section id="contact" className="bg-[#1a1a2e] text-[#f3f0ff] mt-6">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Left Section */}
          <div>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-[1.02] max-w-3xl mb-6 reveal">
              Let&apos;s design, shape and elevate incredible work together.
            </h2>

            <p className="font-body text-base text-white/60 leading-relaxed max-w-lg reveal reveal-delay-1">
              I&apos;m always open to interesting freelance projects, creative collaborations, and conversations around thoughtful design.
            </p>
          </div>

          {/* Right Section - Social Links */}
          <div className="space-y-4 reveal reveal-delay-2">

            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="flex items-center gap-5 bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-5 group hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#7c5cfa] flex items-center justify-center text-white flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                  {s.icon}
                </div>

                <div className="min-w-0">
                  <p className="font-body text-xs text-white/45">
                    {s.label}
                  </p>
                  <p className="font-body text-sm text-white/90 truncate mt-1">
                    {s.value}
                  </p>
                </div>

                <svg
                  className="ml-auto text-[#b8aaff] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            ))}

            {/* Location */}
            <div className="flex items-center gap-4 px-6 py-5 bg-[#7c5cfa]/15 border border-[#7c5cfa]/20 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-[#7c5cfa]/30 flex items-center justify-center flex-shrink-0">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#b8aaff"
                  strokeWidth="1.7"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>

              <div>
                <p className="font-body text-xs text-white/45">
                  Location
                </p>
                <p className="font-body text-sm text-[#d9d1ff] mt-1">
                  Mangalore, Karnataka, India
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
