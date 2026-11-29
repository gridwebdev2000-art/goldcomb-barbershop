'use client'

import { useEffect, useRef } from 'react'

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const el = ref.current
    if (!el) return

    const alreadyVisited = sessionStorage.getItem('goldcomb_visited') === '1'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (alreadyVisited || reducedMotion) {
      el.style.display = 'none'
      sessionStorage.setItem('goldcomb_visited', '1')
      return
    }

    // Complete cleanly under 2 seconds (1.25s display + 0.45s fade = 1.7s)
    const timer = setTimeout(() => {
      el.classList.add('done')
      sessionStorage.setItem('goldcomb_visited', '1')
      setTimeout(() => {
        el.style.display = 'none'
      }, 480)
    }, 1250)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div id="preloader" ref={ref} aria-hidden="true">
      <div className="wordmark">Goldcomb</div>
      <div className="gold-line" />
    </div>
  )
}
