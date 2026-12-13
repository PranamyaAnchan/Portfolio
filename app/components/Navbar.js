'use client'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'

// hrefs start with "/#" so the bar also works on /projects/... pages.
// primary: true shows the link in the desktop bar. Everything shows in the mobile menu.
const links = [
  { label: 'Services',   href: '/#services',   primary: false },
  { label: 'About',      href: '/#about',      primary: true  },
  { label: 'Skills',     href: '/#skills',     primary: false },
  { label: 'Experience', href: '/#experience', primary: true  },
  { label: 'Projects',   menu: true,            primary: true  },
  { label: 'Creative',   href: '/#creative',   primary: false },
  { label: 'Case Study', href: '/#casestudy',  primary: true  },
  { label: 'Education',  href: '/#education',  primary: false },
  { label: 'Contact',    href: '/#contact',    primary: true  },
]

const projectMenu = [
  { label: 'UI/UX design', href: '/projects/uiux',        text: 'Apps, dashboards and websites' },
  { label: 'Development',  href: '/projects/development', text: 'Sites and apps built in code' },
  { label: 'Book covers',  href: '/projects/book-covers', text: 'Illustrated and photographed covers' },
]

const Chevron = ({ open }) => (
  <svg
    width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
    className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
)

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false)
  const [open, setOpen]                 = useState(false)   // mobile menu
  const [menuOpen, setMenuOpen]         = useState(false)   // desktop dropdown
  const [mobileProjects, setMobileProjects] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    const onDown   = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false) }
    const onKey    = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    onScroll()
    window.addEventListener('scroll', onScroll)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-[#e2dbfc]/85 backdrop-blur-md shadow-[0_1px_0_rgba(124,92,250,0.18)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-display text-xl font-medium tracking-wide text-[#1a1a2e]">
          KPA<span className="text-[#7c5cfa]">.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {links.filter((l) => l.primary).map((l) =>
            l.menu ? (
              <li
                key="projects"
                ref={menuRef}
                className="relative"
                onMouseEnter={() => setMenuOpen(true)}
                onMouseLeave={() => setMenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-haspopup="true"
                  aria-expanded={menuOpen}
                  className="nav-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-body text-[#1a1a2e]/75 hover:text-[#1a1a2e]"
                >
                  Projects <Chevron open={menuOpen} />
                </button>

                {/* pt-3 keeps the hover alive between the button and the panel */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 transition-all duration-200 ${
                    menuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                  }`}
                >
                  <div className="w-64 bg-[#f3f0ff] border border-[#cbc1f6] rounded-2xl p-2 shadow-[0_24px_60px_rgba(75,47,196,0.25)]">
                    {projectMenu.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-4 py-3 hover:bg-[#e2dbfc] transition-colors"
                      >
                        <span className="block font-body text-sm text-[#1a1a2e]">{item.label}</span>
                        <span className="block font-body text-xs text-[#1a1a2e]/55 mt-0.5">{item.text}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ) : (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="nav-pill px-3.5 py-1.5 rounded-full text-sm font-body text-[#1a1a2e]/75 hover:text-[#1a1a2e]"
                >
                  {l.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Desktop CTA */}
        <Link
          href="/#contact"
          className="hidden lg:inline-flex items-center gap-2 font-body text-sm px-5 py-2 rounded-full bg-[#1a1a2e] text-[#f3f0ff] hover:bg-[#7c5cfa] transition-colors duration-300"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#b8aaff] animate-pulse" />
          Available for opportunities
        </Link>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block w-6 h-px bg-[#1a1a2e] transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-px bg-[#1a1a2e] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-[#1a1a2e] transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          open ? 'max-h-[640px] opacity-100' : 'max-h-0 opacity-0'
        } bg-[#e2dbfc]/95 backdrop-blur-md border-t border-[#7c5cfa]/15`}
      >
        <ul className="flex flex-col px-6 py-4 gap-1">
          {links.map((l) =>
            l.menu ? (
              <li key="projects">
                <button
                  type="button"
                  onClick={() => setMobileProjects((v) => !v)}
                  aria-expanded={mobileProjects}
                  className="w-full flex items-center justify-between text-base font-body text-[#1a1a2e]/85 py-2 hover:text-[#6b3ef0] transition-colors"
                >
                  Projects <Chevron open={mobileProjects} />
                </button>
                <ul className={`overflow-hidden transition-all duration-300 pl-4 border-l border-[#7c5cfa]/30 ${mobileProjects ? 'max-h-48 my-1' : 'max-h-0'}`}>
                  {projectMenu.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => { setOpen(false); setMobileProjects(false) }}
                        className="block text-sm font-body text-[#1a1a2e]/75 py-2 hover:text-[#6b3ef0] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block text-base font-body text-[#1a1a2e]/85 py-2 hover:text-[#6b3ef0] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </div>
    </header>
  )
}