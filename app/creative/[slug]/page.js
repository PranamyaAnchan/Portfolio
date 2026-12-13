import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { covers, getCover } from '../../data/covers'

export function generateStaticParams() {
  return covers.map((cover) => ({
    slug: cover.slug,
  }))
}

export default async function CreativeDetail({ params }) {
  const { slug } = await params
  const cover = getCover(slug)

  if (!cover) notFound()

  const currentIndex = covers.findIndex((c) => c.slug === slug)
  const nextCover = covers[(currentIndex + 1) % covers.length]

  return (
    <>
      <Navbar />

      <main className="min-h-screen text-[#1a1a2e] px-6 md:px-10 pt-24 pb-14">
        <div className="max-w-7xl mx-auto">

          {/* Hero */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

            <div className="relative w-full max-w-md mx-auto aspect-[2/3] rounded-3xl overflow-hidden bg-gradient-to-br from-[#7c5cfa] to-[#4b2fc4] shadow-[0_30px_70px_rgba(75,47,196,0.3)]">
              <Image
                src={cover.image}
                alt={`${cover.title} book cover`}
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            <div>
              <span className="inline-block font-body text-xs px-3 py-1 rounded-full bg-[#f3f0ff] border border-[#cbc1f6] text-[#6b3ef0] mb-5">
                {cover.genre}
              </span>

              <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.05] mb-4">
                {cover.title}
              </h1>

              <p className="text-[#6b3ef0] text-sm mb-6">
                {cover.role}
              </p>

              <p className="text-[#1a1a2e]/70 leading-relaxed mb-8">
                {cover.summary}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {cover.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs px-3 py-1.5 rounded-full border border-[#1a1a2e]/20 text-[#1a1a2e]/70"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {cover.wattpad && (
                <a
                  href={cover.wattpad}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm px-6 py-3 rounded-full bg-[#1a1a2e] text-[#f3f0ff] hover:bg-[#7c5cfa] transition-colors duration-300"
                >
                  Read on Wattpad ↗
                </a>
              )}
            </div>
          </div>

          {/* Story */}
          <section className="mt-16 md:mt-20">
            <p className="text-sm text-[#6b3ef0] mb-3">The story</p>

            <h2 className="font-display text-4xl md:text-5xl font-light mb-6">
              Behind the cover
            </h2>

            <div className="space-y-5 text-[#1a1a2e]/70 leading-relaxed">
              {cover.story.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Visual identity */}
          <section className="mt-16 md:mt-20">
            <p className="text-sm text-[#6b3ef0] mb-3">Visual identity</p>

            <h2 className="font-display text-4xl md:text-5xl font-light mb-10">
              Colours &amp; typography
            </h2>

            {/* Colour palette */}
            <div className="mb-14">
              <h3 className="text-sm text-[#1a1a2e]/55 mb-5">Colour palette</h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {cover.palette.map((colour) => (
                  <div key={colour.hex}>
                    <div
                      className="h-28 md:h-36 rounded-2xl mb-3 border border-[#1a1a2e]/10"
                      style={{ backgroundColor: colour.hex }}
                    />
                    <p className="text-sm text-[#1a1a2e]/85">{colour.name}</p>
                    <p className="text-xs text-[#1a1a2e]/50 mt-1">{colour.hex}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div>
              <h3 className="text-sm text-[#1a1a2e]/55 mb-5">Typography</h3>

              <div
                className={`grid gap-4 ${
                  cover.typography.length === 1
                    ? 'md:grid-cols-1'
                    : cover.typography.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
                }`}
              >
                {cover.typography.map((type, i) => (
                  <div
                    key={type.font}
                    className="rounded-3xl bg-[#f3f0ff] border border-[#cbc1f6] p-6 md:p-8"
                  >
                    <p className="font-body text-sm text-[#6b3ef0] mb-5">
                      Typeface {String(i + 1).padStart(2, '0')}
                    </p>

                    <p
                      style={{ fontFamily: `"${type.font}", ${type.family}` }}
                      className={`leading-tight break-words text-[#1a1a2e] ${
                        cover.typography.length >= 3
                          ? 'text-3xl md:text-2xl lg:text-3xl'
                          : 'text-3xl md:text-4xl'
                      }`}
                    >
                      {type.sample}
                    </p>

                    <div className="mt-7 pt-4 border-t border-[#1a1a2e]/10">
                      <p className="text-sm text-[#1a1a2e]/65">{type.font}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Design notes */}
          <section className="mt-16 md:mt-20">
            <p className="text-sm text-[#6b3ef0] mb-3">Design process</p>

            <h2 className="font-display text-4xl md:text-5xl font-light mb-8">
              The making of it
            </h2>

            <div
              className={`grid gap-4 ${
                cover.notes.length === 1
                  ? 'md:grid-cols-1'
                  : cover.notes.length === 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-3'
              }`}
            >
              {cover.notes.map((note, index) => (
                <div
                  key={index}
                  className="bg-[#f3f0ff] border border-[#cbc1f6] rounded-3xl p-6 md:p-8"
                >
                  <h3 className="font-display text-2xl font-light mb-2">
                    {note.heading}
                  </h3>

                  <p className="text-[#1a1a2e]/65 leading-relaxed">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Next cover */}
          <section className="mt-16 md:mt-20 pt-8 border-t border-[#1a1a2e]/20">
            <p className="text-sm text-[#1a1a2e]/55 mb-4">Continue exploring</p>

            <Link
              href={`/creative/${nextCover.slug}`}
              className="group flex items-center justify-between gap-6"
            >
              <div>
                <p className="font-display text-3xl md:text-4xl font-light group-hover:text-[#6b3ef0] transition-colors">
                  {nextCover.title}
                </p>

                <p className="text-sm text-[#1a1a2e]/55 mt-2">Next cover</p>
              </div>

              <span className="text-3xl text-[#1a1a2e]/50 group-hover:text-[#6b3ef0] group-hover:translate-x-2 transition-all">
                →
              </span>
            </Link>
          </section>

        </div>
      </main>

      <Footer />
    </>
  )
}