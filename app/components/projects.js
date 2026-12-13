'use client'
import Link from 'next/link'
import Image from 'next/image'
import { projects, categories, SHOW_PROJECT_IMAGES, HOME_PROJECT_COUNT } from '../data/projects'

const Arrow = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
)

export default function Projects() {
  // Only the first HOME_PROJECT_COUNT projects (4) appear on the home page.
  // The first one is shown large. The rest appear as a list.
  const [featured, ...rest] = projects.slice(0, HOME_PROJECT_COUNT)

  return (
    <section id="projects" className="py-14 md:py-20 px-6 md:px-10 max-w-7xl mx-auto">
      <p className="font-body text-sm text-[#6b3ef0] mb-4 reveal">Portfolio</p>
      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-10 leading-[1.05] reveal">
        Selected works
      </h2>

      {/* Featured */}
      <div className="reveal grid md:grid-cols-2 bg-[#1a1a2e] text-[#f3f0ff] rounded-[2rem] overflow-hidden mb-10">
        <div className="p-8 md:p-12 flex flex-col justify-between gap-10">
          <div>
            <span className="inline-block font-body text-xs px-3 py-1 rounded-full bg-[#7c5cfa] text-white mb-6">
              {featured.status}
            </span>
            <h3 className="font-display text-5xl md:text-6xl font-light leading-none">{featured.title}</h3>
            <p className="font-body text-sm text-[#b8aaff] mt-3 mb-6">{featured.subtitle}</p>
            <p className="font-body text-base text-white/65 leading-relaxed">{featured.desc}</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {featured.tags.map((t) => (
                <span key={t} className="font-body text-xs px-3 py-1.5 rounded-full border border-white/20 text-white/70">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {featured.liveLink && (
              <a
                href={featured.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors"
              >
                Visit site <Arrow size={14} />
              </a>
            )}
            {featured.href && (
              <Link
                href={featured.href}
                className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 border border-white/25 text-white/85 rounded-full hover:bg-white/10 transition-colors"
              >
                View project
              </Link>
            )}
          </div>
        </div>

        <div className="relative min-h-[260px] bg-gradient-to-br from-[#7c5cfa] to-[#4b2fc4]">
          {SHOW_PROJECT_IMAGES && featured.image ? (
            <Image
              src={featured.image}
              alt={`${featured.title} preview`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <span className="font-display text-6xl md:text-7xl font-light text-white/90 text-center">
                {featured.title}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* List */}
      <div className="border-t border-[#1a1a2e]/20">
        {rest.map((p, i) => (
          <div
            key={p.title}
            className={`reveal reveal-delay-${(i % 3) + 1} group grid md:grid-cols-[1.2fr_2fr_auto] gap-4 md:gap-10 items-start md:items-center py-8 border-b border-[#1a1a2e]/20 px-2 md:px-4 -mx-2 md:-mx-4 rounded-2xl transition-colors duration-300 hover:bg-[#f3f0ff]`}
          >
            <div>
              <h3 className="font-display text-3xl md:text-4xl font-light text-[#1a1a2e] group-hover:text-[#6b3ef0] transition-colors">
                {p.title}
              </h3>
              <p className="font-body text-sm text-[#1a1a2e]/55 mt-1">{p.subtitle}</p>
            </div>

            <div>
              <p className="font-body text-sm text-[#1a1a2e]/65 leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                <span className="font-body text-xs px-3 py-1 rounded-full bg-[#7c5cfa] text-white">{p.status}</span>
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-body text-xs px-3 py-1 rounded-full border border-[#1a1a2e]/20 text-[#1a1a2e]/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap md:flex-col gap-2 md:items-stretch">
              <Link
                href={p.href}
                className="inline-flex items-center justify-center gap-1.5 font-body text-xs px-5 py-2.5 bg-[#1a1a2e] text-[#f3f0ff] rounded-full hover:bg-[#7c5cfa] transition-colors duration-300"
              >
                View project <Arrow />
              </Link>
              {p.type === 'uiux' && p.protoLink && (
                <a
                  href={p.protoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 font-body text-xs px-5 py-2.5 border border-[#1a1a2e]/25 text-[#1a1a2e]/80 rounded-full hover:bg-[#e2dbfc] transition-colors duration-300"
                >
                  Prototype
                </a>
              )}
              {p.caseStudy && (
                <Link
                  href={p.caseStudy}
                  className="inline-flex items-center justify-center gap-1.5 font-body text-xs px-5 py-2.5 border border-[#1a1a2e]/25 text-[#1a1a2e]/80 rounded-full hover:bg-[#e2dbfc] transition-colors duration-300"
                >
                  Case study
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Category pages */}
      <div className="reveal mt-8 flex flex-wrap items-center gap-3">
        <span className="font-body text-sm text-[#1a1a2e]/60 mr-2">Browse all projects</span>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/projects/${c.slug}`}
            className="inline-flex items-center gap-2 font-body text-sm px-5 py-2.5 rounded-full border border-[#1a1a2e]/25 text-[#1a1a2e]/85 hover:bg-[#1a1a2e] hover:text-[#f3f0ff] transition-colors duration-300"
          >
            {c.label} <Arrow size={12} />
          </Link>
        ))}
      </div>
    </section>
  )
}