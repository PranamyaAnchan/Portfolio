'use client'
import { useEffect, useRef, useState } from 'react'

// Full-width cover. Shows your image if the file exists in /public,
// otherwise a plain blank gradient block (no text).
//
// The box keeps a fixed shape per screen size, so the page never jumps or
// breaks, and the image always fills it edge to edge (object-cover):
//   phones   4:3
//   tablets  16:9
//   laptops  21:9
export default function CategoryHero({ src, label }) {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef(null)

  // If the image already failed before React attached onError, catch it here.
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [src])

  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] max-h-[760px] overflow-hidden bg-gradient-to-br from-[#7c5cfa] to-[#4b2fc4]">
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={`${label}: a collage of project screens`}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}