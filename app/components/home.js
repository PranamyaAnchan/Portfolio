'use client'
import { useEffect, useState } from 'react'

// ─── Edit these ──────────────────────────────────────────────
const PORTRAIT = '/me.png'           // transparent-background photo in /public/me.png
const RESUME   = '/resume.pdf'       // put your resume in /public/resume.pdf

const phrases = [
  'feel effortless.',
  'tell a story.',
  'work in real life.',
  'people enjoy using.',
]

const stats = [
  { value: '13+', label: 'Projects delivered' },
  { value: '6+',  label: 'Clients served' },
  { value: '8+',  label: 'UI/UX projects' },
  { value: '3+',  label: 'Book covers designed' },
]

const marquee = [
  'UI/UX design',
  'Wireframing',
  'Prototyping',
  'Design systems',
  'Book cover design',
  'Frontend development',
  'Figma',
  'React.js',
]
// ─────────────────────────────────────────────────────────────

function useTypewriter(list) {
  const [index, setIndex]   = useState(0)
  const [text, setText]     = useState('')
  const [deleting, setDel]  = useState(false)

  useEffect(() => {
    const full = list[index]
    let t
    if (!deleting && text === full) {
      t = setTimeout(() => setDel(true), 1700)
    } else if (deleting && text === '') {
      setDel(false)
      setIndex((index + 1) % list.length)
    } else {
      t = setTimeout(
        () => setText(full.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? 30 : 65
      )
    }
    return () => clearTimeout(t)
  }, [text, deleting, index, list])

  return text
}

export default function Home() {
  const typed = useTypewriter(phrases)
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <>
      <section id="hero" className="relative overflow-hidden">
        {/* soft colour fields */}
        <div
          className="absolute -top-32 -right-24 w-[560px] h-[560px] rounded-full opacity-40 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #7c5cfa 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 -left-20 w-[420px] h-[420px] rounded-full opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #b8aaff 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-28 md:pt-32 pb-10">
          <div className="grid md:grid-cols-[1.25fr_1fr] gap-12 md:gap-10 items-center">
            {/* Left */}
            <div className="md:pb-12">
              <p className="font-body text-sm text-[#1a1a2e]/60 mb-5">
                Hi, I&apos;m K Pranamya Anchan, a UI/UX designer, frontend developer and book cover designer.
              </p>

              <h1
                className="font-display font-light text-[#1a1a2e] leading-[1.05]"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4.5rem)' }}
              >
                <span className="whitespace-nowrap">I design things that</span>
                <br />
                <span className="text-[#7c5cfa] min-h-[1em] inline-block whitespace-nowrap">
                  {typed}
                  <span className="caret" aria-hidden="true" />
                </span>
              </h1>

              <p className="font-body text-base md:text-lg text-[#1a1a2e]/65 leading-relaxed mt-8 max-w-xl">
                I turn complex flows into calm, usable interfaces, from Figma wireframes to
                shipped React code, and I design book covers that tell a whole story in one image.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <a
                  href={RESUME}
                  download
                  className="inline-flex items-center gap-2 bg-[#1a1a2e] text-[#f3f0ff] font-body text-sm px-7 py-3.5 rounded-full hover:bg-[#7c5cfa] transition-colors duration-300"
                >
                  Download resume
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 3v13m0 0l-5-5m5 5l5-5M4 21h16" />
                  </svg>
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center border border-[#1a1a2e]/30 text-[#1a1a2e] font-body text-sm px-7 py-3.5 rounded-full hover:border-[#7c5cfa] hover:text-[#6b3ef0] transition-colors duration-300"
                >
                  View my work
                </a>
              </div>
            </div>

            {/* Right: portrait. It fills the column at its natural shape and
                stands on the stats line below, so nothing floats in empty space. */}
            <div className="relative w-full max-w-md md:max-w-none mx-auto md:mx-0 aspect-[10/11] overflow-hidden md:aspect-auto md:overflow-visible md:self-stretch md:min-h-[420px]">
              {/* soft glow behind the figure */}
              <div className="absolute inset-x-[12%] bottom-0 h-[75%] rounded-full bg-[#b8aaff]/45 blur-3xl pointer-events-none" />

              {!imgFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={PORTRAIT}
                  alt="K Pranamya Anchan"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[135%] max-w-none h-auto md:inset-0 md:translate-x-0 md:w-full md:h-full md:object-contain md:object-bottom drop-shadow-[0_20px_35px_rgba(75,47,196,0.25)]"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-8xl font-light text-[#7c5cfa]/80">KPA</span>
                </div>
              )}

              <span className="absolute z-10 left-[6%] md:left-[9%] top-[22%] md:top-[15%] bg-[#f3f0ff] text-[#1a1a2e] font-body text-xs px-4 py-2 rounded-full shadow-[0_10px_30px_rgba(26,26,46,0.15)]">
                UI/UX designer
              </span>
              <span className="absolute z-10 right-0 md:-right-4 top-[42%] bg-[#1a1a2e] text-[#f3f0ff] font-body text-xs px-4 py-2 rounded-full shadow-[0_10px_30px_rgba(26,26,46,0.25)]">
                Frontend developer
              </span>
              <span className="absolute z-10 left-0 md:-left-6 bottom-[16%] bg-[#f3f0ff] text-[#1a1a2e] font-body text-xs px-4 py-2 rounded-full shadow-[0_10px_30px_rgba(26,26,46,0.15)]">
                Book cover designer
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-0 grid grid-cols-2 md:grid-cols-4 border-t border-[#1a1a2e]/15">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-7 md:px-6 ${i % 2 === 1 ? 'pl-6' : ''} ${i !== 0 ? 'md:border-l border-[#1a1a2e]/15' : ''} ${i === 1 ? 'border-l border-[#1a1a2e]/15 md:border-l' : ''} ${i === 3 ? 'border-l border-[#1a1a2e]/15' : ''}`}
              >
                <p className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e]">{s.value}</p>
                <p className="font-body text-sm text-[#1a1a2e]/55 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee band */}
      <div className="marquee bg-[#7c5cfa] text-white overflow-hidden py-5" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i} className="flex items-center font-display text-2xl md:text-3xl font-light italic whitespace-nowrap">
              <span className="px-8">{item}</span>
              <span className="text-[#1a1a2e]/70 text-xl">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}