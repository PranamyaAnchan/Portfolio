"use client";

const process = ["Discover", "Define", "Design", "Validate", "Deliver"];

export default function About() {
  return (
    <section id="about" className="py-14 md:py-20 px-6 md:px-10 max-w-7xl mx-auto">
      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-8 reveal">
        About me
      </h2>

      <div className="grid md:grid-cols-6 gap-4">
        {/* Bio */}
        <div className="md:col-span-4 bg-[#f3f0ff] border border-[#cbc1f6] rounded-3xl p-8 md:p-10 reveal">
          {/* Intro */}
          <p className="font-display text-2xl md:text-3xl font-light text-[#1a1a2e] leading-snug mb-8">
            I&apos;m K Pranamya Anchan, a UI/UX designer
            based in Mangalore, India. I&apos;m currently an Associate UI/UX
            Designer at Brandquake, and I also design book covers.
          </p>

          <div className="space-y-5 text-[#1a1a2e]/70 font-body text-base leading-relaxed">
            <p>
              Art is where my design started, and I never really left it. I
              draw, photograph and design book covers, and I bring that same eye
              to every interface I make: the colour of a button, the space
              around a headline, the small moment that makes a screen feel cared
              for.
            </p>
            <p>
              Day to day, I design websites, dashboards and apps for clients,
              from back-office panels for wealth management to marketing sites
              for IT staffing, dental care and small brands. I like taking a
              design all the way to code, so what I draw in Figma is what ends
              up live.
            </p>
            <p>
              Every project gets the same effort, whether it&apos;s a full
              back-office panel or a single book cover. I love creativity, and I
              put it into my clients&apos; work as if it were my own.
            </p>
          </div>
          <a
            href="mailto:kpranamyaanchan@gmail.com"
            className="inline-flex items-center gap-2 mt-8 font-body text-sm text-[#6b3ef0] hover-line"
          >
            kpranamyaanchan@gmail.com
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>

        {/* Current role */}
        <div className="md:col-span-2 bg-[#1a1a2e] text-[#f3f0ff] rounded-3xl p-8 flex flex-col justify-between reveal reveal-delay-1">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b8aaff] animate-pulse" />
            <p className="font-body text-sm text-[#b8aaff]">Current role</p>
          </div>
          <div>
            <p className="font-display text-3xl font-light leading-tight">Associate UI/UX Designer</p>
            <p className="font-body text-sm text-[#b8aaff] mt-2">Brandquake, Aug 2026 to present</p>
            <p className="font-body text-sm text-white/60 leading-relaxed mt-4">
              Designing back-office panels and websites for clients in wealth
              management, IT staffing, dental care, and small retail brands,
              working directly with clients and the development team.
            </p>
          </div>
        </div>

        {/* Process */}
        <div className="md:col-span-4 bg-[#f3f0ff] border border-[#cbc1f6] rounded-3xl p-8 md:p-10 reveal">
          <p className="font-body text-sm text-[#1a1a2e]/55 mb-6">How I work</p>
          <ol className="flex flex-wrap gap-3">
            {process.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-3 bg-[#e2dbfc] rounded-full pl-2 pr-5 py-2"
              >
                <span className="w-7 h-7 rounded-full bg-[#7c5cfa] text-white font-mono text-xs flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="font-body text-sm text-[#1a1a2e]">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Achievement */}
        <div className="md:col-span-2 bg-[#7c5cfa] text-white rounded-3xl p-8 reveal reveal-delay-1">
          <p className="font-body text-sm text-white/70 mb-3">Achievement</p>
          <p className="font-display text-2xl font-light leading-snug">
            Consolation Prize, CIDECODE Hackathon
          </p>
          <p className="font-body text-sm text-white/75 mt-3 leading-relaxed">
            CCITR × PES University: Blockchain Evidence Tracker
          </p>
        </div>
      </div>
    </section>
  );
}