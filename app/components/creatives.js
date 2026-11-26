import Link from 'next/link'
import Image from 'next/image'
import { covers } from '../data/covers'

export default function Creative() {
  return (
    <section id="creative" className="py-10 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16 reveal">
        <div className="section-rule" />
        <span className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase">Creative</span>
      </div>

      <h2 className="font-display text-5xl md:text-6xl font-light text-[#1a1a2e] mb-6 reveal">
        Book covers &amp;<br /><span className="italic text-[#7c5cfa]">visual stories.</span>
      </h2>

      <p className="font-body text-sm text-[#1a1a2e]/60 leading-relaxed max-w-xl mb-14 reveal">
        Away from screens and flows, I design covers that turn a whole story into a single image.
        Open a cover to see how it came together.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-8">
        {covers.map((c, i) => (
          <Link
            key={c.slug}
            href={`/creative/${c.slug}`}
            className={`reveal reveal-delay-${(i % 4) + 1} group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7c5cfa] rounded-2xl`}
          >
            <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#ede9ff] to-[#d8d0ff] shadow-[0_10px_30px_rgba(124,92,250,0.10)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_24px_50px_rgba(124,92,250,0.22)]">
              <Image
                src={c.image}
                alt={`${c.title} book cover`}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <p className="font-display text-2xl text-[#1a1a2e] mt-4 leading-tight">{c.title}</p>
            <p className="font-body text-xs text-[#1a1a2e]/40 mt-1 tracking-wide">{c.genre}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}