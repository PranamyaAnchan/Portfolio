import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import CategoryHero from '../../components/CategoryHero'
import {
  categories,
  getCategory,
  getProjectsByCategory,
  SHOW_PROJECT_IMAGES,
} from '../../data/projects'

// Cover images live in /public/projects/. One per category, named:
//   hero-uiux.png   hero-development.png   hero-book-covers.png
// Recommended size: 2400 × 1030 (21:9). Keep it under ~600 KB.
const HERO_EXT = 'png'

// Projects that should open their own page on this site instead of the
// live website. Key = project title exactly as it appears in data/projects.js.
// (If a project already has `href` in the data file, that wins.)
const INTERNAL_ROUTES = {
  Axiomvee: '/project/axiomvee',
}

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) return {}
  return {
    title: `${cat.title} Projects | K Pranamya Anchan`,
    description: cat.blurb,
  }
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
)

export default async function CategoryPage({ params }) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) notFound()

  const list = getProjectsByCategory(category)
  const isCover = category === 'book-covers'

  return (
    <>
      <Navbar />

      {/* Page heading for screen readers and search engines (not shown) */}
      <h1 className="sr-only">{cat.title}</h1>

      <main className="pt-16 pb-14">
        {/* Full-width cover, edge to edge */}
        <CategoryHero
          src={`/projects/hero-${category}.${HERO_EXT}`}
          label={cat.title}
        />

        {/* Project rows */}
        <div className="px-6 md:px-10 max-w-7xl mx-auto mt-10 md:mt-14">
          <div className="border-t border-[#1a1a2e]/20">
            {list.map((p, i) => {
              const internalHref = p.href || INTERNAL_ROUTES[p.title]
              const internal = Boolean(internalHref)
              const Row = internal ? Link : 'a'
              const rowProps = internal
                ? { href: internalHref }
                : { href: p.liveLink, target: '_blank', rel: 'noopener noreferrer' }

              return (
                <Row
                  key={p.title}
                  {...rowProps}
                  className="group grid md:grid-cols-[1.1fr_1fr] gap-8 md:gap-14 items-center py-10 md:py-12 border-b border-[#1a1a2e]/20 -mx-4 px-4 rounded-3xl transition-colors duration-300 hover:bg-[#f3f0ff]"
                >
                  <div>
                    <div className="flex items-baseline gap-4 mb-4">
                      <span className="font-display text-3xl font-light text-[#7c5cfa]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-body text-sm text-[#1a1a2e]/55">{p.subtitle}</span>
                    </div>

                    <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] leading-[1.05] group-hover:text-[#6b3ef0] transition-colors">
                      {p.title}
                    </h2>

                    <p className="font-body text-sm md:text-base text-[#1a1a2e]/65 leading-relaxed mt-4 max-w-lg">
                      {p.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      <span className="font-body text-xs px-3 py-1 rounded-full bg-[#7c5cfa] text-white">
                        {p.status}
                      </span>
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="font-body text-xs px-3 py-1 rounded-full border border-[#1a1a2e]/20 text-[#1a1a2e]/65"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-2 mt-7 font-body text-sm text-[#1a1a2e] group-hover:text-[#6b3ef0] transition-colors">
                      {internal ? 'View project' : 'Visit site'} <Arrow />
                    </span>
                  </div>

                  {/* Image panel */}
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br from-[#7c5cfa] to-[#4b2fc4] shadow-[0_20px_50px_rgba(75,47,196,0.25)] transition-transform duration-500 group-hover:-translate-y-1">
                    {isCover ? (
                      <div className="absolute inset-y-5 left-1/2 -translate-x-1/2 aspect-[2/3] rounded-lg overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
                        <Image
                          src={p.image}
                          alt={`${p.title} book cover`}
                          fill
                          sizes="200px"
                          className="object-cover"
                        />
                      </div>
                    ) : SHOW_PROJECT_IMAGES ? (
                      <Image
                        src={p.image}
                        alt={`${p.title} preview`}
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center p-6">
                        <span className="font-display text-4xl md:text-5xl font-light text-white/90 text-center">
                          {p.title}
                        </span>
                      </div>
                    )}
                  </div>
                </Row>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}