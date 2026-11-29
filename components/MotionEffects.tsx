'use client'

import { useEffect } from 'react'

export default function MotionEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))

    if (reducedMotion) {
      reveals.forEach((el) => el.classList.add('visible'))
      return
    }

    // Reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    )

    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('visible')
      } else {
        observer.observe(el)
      }
    })

    // Magnetic buttons (desktop fine pointer only, transform only)
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const magneticCleanups: Array<() => void> = []

    if (isFinePointer) {
      const buttons = document.querySelectorAll<HTMLElement>('.magnetic-btn')
      buttons.forEach((btn) => {
        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect()
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22
          const clampedX = Math.max(-7, Math.min(7, dx))
          const clampedY = Math.max(-5, Math.min(5, dy))
          btn.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`
        }
        const onLeave = () => {
          btn.style.transform = 'translate3d(0, 0, 0)'
        }
        btn.addEventListener('mousemove', onMove, { passive: true })
        btn.addEventListener('mouseleave', onLeave, { passive: true })
        magneticCleanups.push(() => {
          btn.removeEventListener('mousemove', onMove)
          btn.removeEventListener('mouseleave', onLeave)
        })
      })
    }

    // Light parallax on gallery items (transform only)
    let rafId = 0
    const updateParallax = () => {
      rafId = 0
      const items = document.querySelectorAll<HTMLElement>('[data-parallax]')
      const viewH = window.innerHeight
      items.forEach((item) => {
        const speed = parseFloat(item.dataset.parallax || '0')
        if (!speed) return
        const rect = item.getBoundingClientRect()
        if (rect.bottom < -100 || rect.top > viewH + 100) return
        const centerOffset = (rect.top + rect.height / 2 - viewH / 2) / viewH
        const shift = Math.max(-14, Math.min(14, centerOffset * speed * 26))
        item.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`
      })
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateParallax()

    return () => {
      observer.disconnect()
      magneticCleanups.forEach((fn) => fn())
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return null
}
