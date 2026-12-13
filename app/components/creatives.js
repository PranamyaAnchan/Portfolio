
import Link from 'next/link'
import Image from 'next/image'
import { covers } from '../data/covers'

export default function Creative() {
  return (
    <section
      id="creative"
      className="bg-[#1a1a2e] text-[#f3f0ff] my-6"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-08">

        {/* Section heading */}
        <p className="font-body text-sm text-[#b8aaff] mb-4 reveal">
          Creative
        </p>

        <h2 className="font-display text-5xl md:text-6xl font-light mb-6 leading-[1.05] reveal">
          Book covers and visual stories
        </h2>

        <p className="font-body text-base text-white/60 leading-relaxed max-w-xl mb-10 reveal">
          Away from screens and flows, I design covers that turn a whole
          story into a single image. Open a cover to see how it came together.
        </p>

        {/* Book covers grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-8">

          {covers.map((c, i) => (
            <Link
              key={c.slug}
              href={`/creative/${c.slug}`}
              aria-label={`Explore ${c.title} book cover`}
              className={`reveal reveal-delay-${(i % 4) + 1} group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8aaff]`}
            >

              {/* Cover image */}
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#7c5cfa] to-[#4b2fc4] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_24px_50px_rgba(124,92,250,0.45)]">

                <Image
                  src={c.image}
                  alt={`${c.title} book cover`}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">

                  <span className="font-body text-sm text-white px-5 py-2.5 rounded-full border border-white/60 bg-white/10 backdrop-blur-sm opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">

                    Explore cover ↗

                  </span>

                </div>

              </div>

              {/* Cover information */}
              <div className="mt-4">

                <p className="font-display text-2xl text-white leading-tight group-hover:text-[#b8aaff] transition-colors duration-300">
                  {c.title}
                </p>

                <p className="font-body text-xs text-white/50 mt-1 tracking-wide">
                  {c.genre}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  )
}
