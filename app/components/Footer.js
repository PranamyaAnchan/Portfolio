'use client'

export default function Footer() {
  return (
    <footer className="border-t border-[#ede9ff] py-10 px-6 md:px-16 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-display text-xl font-light text-[#1a1a2e]">
        KPA<span className="text-[#7c5cfa]">.</span>
      </p>
      <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-wide">
        © {new Date().getFullYear()} K Pranamya Anchan
      </p>
      <a
        href="#hero"
        className="font-mono text-xs text-[#7c5cfa] tracking-widest hover:opacity-70 transition-opacity flex items-center gap-2"
      >
        Back to top ↑
      </a>
    </footer>
  )
}
