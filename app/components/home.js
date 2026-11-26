'use client'

export default function Home() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-6xl mx-auto overflow-hidden"
    >
      {/* Background decorative blobs */}
      <div
        className="absolute -top-32 right-8 w-[520px] h-[520px] rounded-full opacity-[0.2] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7c5cfa 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-10 w-[360px] h-[360px] rounded-full opacity-[0.2] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7c5cfa 0%, transparent 70%)' }}
      />

      {/* Floating pill badge */}
      <div className="mb-8 inline-flex items-center gap-2 bg-[#ede9ff] text-[#6b3ef0] rounded-full px-4 py-1.5 text-xs font-mono tracking-widest uppercase w-fit animate-fade-in">
        <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cfa] animate-pulse" />
        Available for opportunities
      </div>

      {/* Name */}
      <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-light text-[#1a1a2e] leading-[0.95] mb-4 animate-fade-up">
        K Pranamya
        <br />
        <span className="italic text-[#7c5cfa]">Anchan</span>
      </h1>

      {/* Title */}
      <p className="font-body text-base md:text-lg text-[#1a1a2e]/50 font-light tracking-wider mt-6 animate-fade-up" style={{ animationDelay: '0.15s' }}>
        UI/UX Designer &nbsp;·&nbsp; Frontend Developer &nbsp;·&nbsp; Book Cover Designer
      </p>

      {/* Tagline */}
      <p className="font-display italic text-2xl md:text-3xl text-[#1a1a2e]/70 mt-4 max-w-xl leading-snug animate-fade-up" style={{ animationDelay: '0.25s' }}>
        "Designing pixels with purpose,<br />building experiences that feel alive."
      </p>

      {/* CTA buttons */}
      <div className="flex flex-wrap gap-4 mt-10 animate-fade-up" style={{ animationDelay: '0.35s' }}>
        <a
          href="#projects"
          className="bg-[#1a1a2e] text-[#fafaf8] font-body text-sm px-7 py-3.5 rounded-full hover:bg-[#7c5cfa] transition-all duration-300 tracking-wide"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="border border-[#1a1a2e]/20 text-[#1a1a2e] font-body text-sm px-7 py-3.5 rounded-full hover:border-[#7c5cfa] hover:text-[#7c5cfa] transition-all duration-300 tracking-wide"
        >
          Get in Touch
        </a>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-float">
        <span className="font-mono text-xs tracking-widest">scroll</span>
        <div className="w-px h-10 bg-[#1a1a2e]" />
      </div>
    </section>
  )
}
