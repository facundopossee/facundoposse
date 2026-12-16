'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = Array.from(document.querySelectorAll<HTMLElement>('.intro, .block-section'))
    if (!targets.length) return

    document.documentElement.dataset.reveal = 'ready'

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    targets.forEach((el) => observer.observe(el))

    // A real browser back/forward restore (bfcache) freezes and resumes the
    // page without re-running this effect, which would leave anything never
    // scrolled into view stuck at opacity 0. Force it visible in that case.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) targets.forEach((el) => el.classList.add('in-view'))
    }
    window.addEventListener('pageshow', onPageShow)

    return () => {
      observer.disconnect()
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [pathname])

  return null
}
