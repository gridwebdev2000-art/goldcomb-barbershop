'use client'

import { useEffect } from 'react'

export default function WarmSpotlight() {
  useEffect(() => {
    // Desktop only — skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const el = document.getElementById('warm-spotlight') as HTMLElement | null
    if (!el) return

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      el.style.setProperty('--mx', `${x}%`)
      el.style.setProperty('--my', `${y}%`)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return <div id="warm-spotlight" aria-hidden="true" />
}
