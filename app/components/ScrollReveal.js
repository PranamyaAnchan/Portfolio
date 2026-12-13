
'use client'

import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px 40px 0px',
      }
    )

    document.querySelectorAll('.reveal').forEach((element) => {
      revealObserver.observe(element)
    })

    const barObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.3,
      }
    )

    document.querySelectorAll('.skill-bar-fill').forEach((element) => {
      barObserver.observe(element)
    })

    return () => {
      revealObserver.disconnect()
      barObserver.disconnect()
    }
  }, [])

  return null
}
