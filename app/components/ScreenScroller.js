'use client'
import { useEffect, useRef, useState } from 'react'

// One screen. Shows the image if the file exists, otherwise a phone-shaped placeholder.
function Screen({ src, alt, index }) {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [src])

  const height = 'h-[440px] md:h-[560px]'

  if (failed) {
    return (
      <div
        className={`shrink-0 ${height} aspect-[9/19] rounded-[1.75rem] bg-gradient-to-br from-[#7c5cfa] to-[#4b2fc4] border-2 border-dashed border-white/35 flex flex-col items-center justify-center text-center p-4`}
      >
        <p className="font-display text-3xl font-light text-white/90">
          {String(index + 1).padStart(2, '0')}
        </p>
        <p className="font-body text-xs text-white/70 mt-2">Screen goes here</p>
        <p className="font-mono text-[10px] text-white/50 mt-1 break-all">public{src}</p>
      </div>
    )
  }

  return (
    <div className={`shrink-0 ${height} rounded-[1.75rem] overflow-hidden shadow-[0_20px_50px_rgba(75,47,196,0.25)] bg-[#f3f0ff]`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        draggable={false}
        onError={() => setFailed(true)}
        className="h-full w-auto block select-none"
      />
    </div>
  )
}

export default function ScreenScroller({ screens }) {
  const trackRef = useRef(null)
  const drag = useRef({ down: false, startX: 0, startLeft: 0 })
  const [grabbing, setGrabbing] = useState(false)

  const scrollByPage = (dir) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  // Mouse drag (touch screens and trackpads already scroll natively)
  const onMouseDown = (e) => {
    drag.current = { down: true, startX: e.pageX, startLeft: trackRef.current.scrollLeft }
    setGrabbing(true)
  }
  const onMouseMove = (e) => {
    if (!drag.current.down) return
    e.preventDefault()
    trackRef.current.scrollLeft = drag.current.startLeft - (e.pageX - drag.current.startX)
  }
  const endDrag = () => {
    drag.current.down = false
    setGrabbing(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="font-body text-sm text-[#1a1a2e]/60">Swipe or drag to see more</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            aria-label="Previous screens"
            className="w-10 h-10 rounded-full border border-[#1a1a2e]/25 text-[#1a1a2e] flex items-center justify-center hover:bg-[#1a1a2e] hover:text-[#f3f0ff] transition-colors"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            aria-label="Next screens"
            className="w-10 h-10 rounded-full border border-[#1a1a2e]/25 text-[#1a1a2e] flex items-center justify-center hover:bg-[#1a1a2e] hover:text-[#f3f0ff] transition-colors"
          >
            →
          </button>
        </div>
      </div>

      {/* Scrollbar hidden in every browser; the strip bleeds to the page edges */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className={`flex gap-4 md:gap-6 overflow-x-auto -mx-6 md:-mx-10 px-6 md:px-10 pb-6 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
          grabbing ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {screens.map((s, i) => (
          <Screen key={s.src} src={s.src} alt={s.alt} index={i} />
        ))}
      </div>
    </div>
  )
}