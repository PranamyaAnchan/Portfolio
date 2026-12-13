'use client'

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e]">
      <div className="border-t border-white/10 max-w-7xl mx-auto py-10 px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display text-xl font-light text-[#f3f0ff]">
          KPA<span className="text-[#7c5cfa]">.</span>
        </p>
        <p className="font-body text-xs text-white/40 tracking-wide">
          © {new Date().getFullYear()} K Pranamya Anchan
        </p>
        <a
          href="#"
          className="font-body text-sm text-[#b8aaff] hover:opacity-70 transition-opacity flex items-center gap-2"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}