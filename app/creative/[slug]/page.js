import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Footer from '../../components/Footer'
import { covers, getCover } from '../../data/covers'

export function generateStaticParams() {
  return covers.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const cover = getCover(slug)
  if (!cover) return {}
  return {
    title: `${cover.title} — Book Cover | K Pranamya Anchan`,
    description: cover.summary,
  }
}

export default async function CoverPage({ params }) {
  const { slug } = await params
  const cover = getCover(slug)
  if (!cover) notFound()

  const index = covers.findIndex((c) => c.slug === slug)
  const next  = covers[(index + 1) % covers.length]

  return (
    <>
      <main className="px-6 md:px-16 max-w-6xl mx-auto pt-28 pb-20">
        <Link
          href="/#creative"
          className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/60 hover:text-[#7c5cfa] transition-colors mb-12"
        >
          ← Back to portfolio
        </Link>

        {/* Top: cover + intro */}
        <div className="grid md:grid-cols-[minmax(0,380px)_1fr] gap-10 md:gap-16 items-start">
          <div className="relative aspect-[2/3] w-full max-w-sm mx-auto md:mx-0 rounded-3xl overflow-hidden bg-gradient-to-br from-[#ede9ff] to-[#d8d0ff] shadow-[0_30px_70px_rgba(124,92,250,0.22)] animate-fade-up">
            <Image
              src={cover.image}
              alt={`${cover.title} book cover`}
              fill
              priority
              sizes="(min-width: 768px) 380px, 90vw"
              className="object-cover"
            />
          </div>

          <div className="animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <span className="inline-block font-body text-xs text-[#6b3ef0] bg-[#ede9ff] px-3 py-1 rounded-full mb-5">
              {cover.genre}
            </span>

            <h1 className="font-display text-5xl md:text-7xl font-light text-[#1a1a2e] leading-[1.02] mb-4">
              {cover.title}
            </h1>

            <p className="font-body text-sm text-[#7c5cfa] mb-8">{cover.role}</p>

            <div className="space-y-4 max-w-xl mb-8">
              {cover.story.map((para, i) => (
                <p key={i} className="font-body text-base text-[#1a1a2e]/65 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {cover.tools.map((t) => (
                <span
                  key={t}
                  className="font-body text-xs px-3 py-1.5 rounded-full border border-[#ede9ff] text-[#1a1a2e]/60 bg-white"
                >
                  {t}
                </span>
              ))}
            </div>

            {cover.wattpad && (
              <a
                href={cover.wattpad}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#1a1a2e] text-[#fafaf8] rounded-full hover:bg-[#7c5cfa] transition-colors duration-300"
              >
                Read on Wattpad
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Design notes */}
        <div className="mt-24">
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-10">
            How it came together
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {cover.notes.map((n) => (
              <div key={n.heading} className="bg-white border border-[#ede9ff] rounded-3xl p-8">
                <h3 className="font-display text-2xl text-[#1a1a2e] mb-3">{n.heading}</h3>
                <p className="font-body text-sm text-[#1a1a2e]/60 leading-relaxed">{n.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Next cover */}
        <div className="mt-24 pt-10 border-t border-[#ede9ff] flex flex-wrap items-center justify-between gap-4">
          <Link href="/#creative" className="font-body text-sm text-[#1a1a2e]/60 hover:text-[#7c5cfa] transition-colors">
            ← All covers
          </Link>
          <Link
            href={`/creative/${next.slug}`}
            className="font-display text-2xl text-[#1a1a2e] hover:text-[#7c5cfa] transition-colors"
          >
            Next: {next.title} →
          </Link>
        </div>
      </main>

      <Footer />
    </>
  )
}