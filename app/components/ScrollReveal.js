'use client'
import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const targets = document.querySelectorAll('.reveal')
    targets.forEach((el) => observer.observe(el))

    // Skill bars
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated')
          }
        })
      },
      { threshold: 0.3 }
    )
    document.querySelectorAll('.skill-bar-fill').forEach((el) => barObserver.observe(el))

    return () => {
      observer.disconnect()
      barObserver.disconnect()
    }
  }, [])

  return null
}
