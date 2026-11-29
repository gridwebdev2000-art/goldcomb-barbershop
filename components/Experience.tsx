'use client'

import { useEffect, useRef, useState } from 'react'
import { BOOKING_URL } from '@/lib/constants'

// Bespoke minimalist SVG line icons: scissors, razor, comb, towel, steam, chair
const icons = {
  chair: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5" />
      <path d="M5 11h14a1 1 0 0 1 1 1v3H4v-3a1 1 0 0 1 1-1Z" />
      <path d="M12 15v5" />
      <path d="M8 20h8" />
    </svg>
  ),
  scissors: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="6" r="2.75" />
      <circle cx="6" cy="18" r="2.75" />
      <path d="M20 4 8.12 15.88" />
      <path d="M14.47 14.48 20 20" />
      <path d="M8.12 8.12 12 12" />
    </svg>
  ),
  razor: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 15 16.5 3.5a2.12 2.12 0 0 1 3 3L7 18" />
      <path d="M4 15l3 3-3.5 2.5L2 19l2-4Z" />
      <path d="m14.5 5.5 3 3" />
    </svg>
  ),
  steam: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 18c0-3 3-4.5 3-8 0-1.8-1-3-1-4.5" />
      <path d="M12 19c0-3.5 3-5 3-8.5 0-2-1-3.2-1-5" />
      <path d="M17 18c0-3 2.5-4.2 2.5-7.2 0-1.5-.8-2.5-.8-3.8" />
      <path d="M4 21h16" />
    </svg>
  ),
  towel: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 4h11a3 3 0 0 1 3 3v12H9V7a3 3 0 0 0-3-3Z" />
      <path d="M6 4a3 3 0 0 0-3 3v7h6" />
      <path d="M9 15h11" />
    </svg>
  ),
  comb: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="6" width="18" height="3.5" rx="1" />
      <path d="M5.5 9.5V18M8.75 9.5V18M12 9.5V18M15.25 9.5V18M18.5 9.5V18" />
    </svg>
  ),
}

const timelineSteps = [
  {
    id: 1,
    icon: 'chair' as const,
    label: '01 \u00b7 Arrival',
    title: 'Welcome',
    text: 'Complimentary sparkling water, coffee or a cold drink \u2014 settle into the lounge unhurried before you even take the chair.',
  },
  {
    id: 2,
    icon: 'scissors' as const,
    label: '02 \u00b7 Craft',
    title: 'The Cut',
    text: 'Precision fades, texture and layers shaped deliberately around your head and hair \u2014 never rushed.',
  },
  {
    id: 3,
    icon: 'razor' as const,
    label: '03 \u00b7 Detail',
    title: 'Beard Lineup & Hot Towel Shave',
    text: 'Crisp, balanced beard lineups paired with steamed hot towels for an effortlessly clean shave.',
  },
  {
    id: 4,
    icon: 'steam' as const,
    label: '04 \u00b7 Restore',
    title: 'Steam Facial & Soothing Eye Patches',
    text: 'Warm facial steam and cooling eye patches \u2014 spa-grade care built directly into your visit.',
  },
  {
    id: 5,
    icon: 'comb' as const,
    label: '05 \u00b7 Polish',
    title: 'Wash & Finish',
    text: 'A refreshing hair wash and clean finish so you walk out looking sharp and feeling renewed.',
  },
]

const services = [
  {
    icon: 'scissors' as const,
    title: 'Precision Cuts',
    desc: 'Skin fades, tapers, texture and layers tailored to your style.',
  },
  {
    icon: 'razor' as const,
    title: 'Beard Lineups',
    desc: 'Sharp symmetry and crisp razor work to frame your cut.',
  },
  {
    icon: 'towel' as const,
    title: 'Hot Towel Shave',
    desc: 'Steamed towels and a close, calm shave without rush.',
  },
  {
    icon: 'steam' as const,
    title: 'Steam Facial',
    desc: 'Aromatic steam facial paired with soothing under-eye patches.',
  },
  {
    icon: 'comb' as const,
    title: 'Wash and Style',
    desc: 'Thorough hair wash and refined finish ready for the rest of your day.',
  },
  {
    icon: 'chair' as const,
    title: 'Kids Welcome',
    desc: 'Dads and sons welcomed together in a clean, patient, family-friendly space.',
  },
]

export default function Experience() {
  const railRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeCount, setActiveCount] = useState(1)

  useEffect(() => {
    const rail = railRef.current
    const progress = progressRef.current
    if (!rail || !progress) return

    const steps = rail.querySelectorAll<HTMLElement>('.timeline-step')

    const update = () => {
      const railRect = rail.getBoundingClientRect()
      const viewH = window.innerHeight
      // 0 when rail top is at viewport bottom, 1 when rail bottom is at viewport top
      const scrolled = Math.min(
        1,
        Math.max(0, (viewH - railRect.top) / (viewH + railRect.height))
      )
      progress.style.transform = `scaleY(${scrolled})`

      let count = 1
      steps.forEach((step, i) => {
        const rect = step.getBoundingClientRect()
        const mid = rect.top + rect.height / 2
        if (mid < viewH * 0.75) count = i + 1
      })
      setActiveCount(count)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section id="experience" className="section-pad" aria-labelledby="experience-heading">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section header */}
        <div className="reveal" style={{ maxWidth: '640px', marginBottom: '5rem' }}>
          <p className="eyebrow" style={{ marginBottom: '1rem' }}>The Experience</p>
          <h2
            id="experience-heading"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              lineHeight: 1.08,
              color: 'var(--champagne)',
              marginBottom: '1.5rem',
            }}
          >
            More Than a Haircut
          </h2>
          <p
            style={{
              color: 'var(--muted)',
              fontSize: '1rem',
              lineHeight: 1.75,
              maxWidth: '40ch',
              marginBottom: '2rem',
            }}
          >
            Every appointment moves at a calm, deliberate cadence &mdash; combining
            classic barbering precision with restorative touches rarely found
            outside a boutique spa.
          </p>
          <div className="hairline" style={{ maxWidth: '220px', marginBottom: '1.75rem' }} aria-hidden="true" />
          <p
            style={{
              color: 'rgba(236, 230, 216, 0.72)',
              fontSize: '0.875rem',
              maxWidth: '38ch',
            }}
          >
            Same-day bookings available when open, and every appointment is
            given the time it deserves.
          </p>
        </div>

        <div className="experience-rail-wrap" ref={railRef}>
          <div className="experience-rail-track" aria-hidden="true" />
          <div className="experience-rail-progress" ref={progressRef} aria-hidden="true" />

          {timelineSteps.map((step, idx) => {
            const isActive = idx + 1 <= activeCount
            return (
              <article
                key={step.id}
                className={`timeline-step reveal${isActive ? ' active' : ''}`}
              >
                <div className="timeline-badge" aria-hidden="true">
                  {icons[step.icon]}
                </div>
                <p
                  className="eyebrow"
                  style={{ marginBottom: '0.5rem', fontSize: '0.625rem' }}
                >
                  {step.label}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-cormorant), Georgia, serif',
                    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                    fontWeight: 400,
                    color: 'var(--champagne)',
                    marginBottom: '0.625rem',
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.9375rem', lineHeight: 1.7 }}>
                  {step.text}
                </p>
              </article>
            )
          })}
        </div>

        {/* Hairline separator */}
        <div className="hairline" style={{ marginBottom: '4.5rem' }} aria-hidden="true" />

        {/* Service Card Grid */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Craft &amp; Care</p>
          <h3
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300,
              color: 'var(--champagne)',
            }}
          >
            Signature Services
          </h3>
        </div>

        <div className="service-grid reveal" role="list">
          {services.map((s) => (
            <div key={s.title} className="service-card" role="listitem">
              <div className="service-icon">{icons[s.icon]}</div>
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-cormorant), Georgia, serif',
                    fontSize: '1.375rem',
                    fontWeight: 500,
                    color: 'var(--champagne)',
                    marginBottom: '0.45rem',
                  }}
                >
                  {s.title}
                </h4>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.65 }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="reveal"
          style={{
            textAlign: 'center',
            marginTop: '2.75rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <p style={{ color: 'var(--muted)', fontSize: '0.9375rem' }}>
            Full menu and pricing:{' '}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--gold-light)',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(201, 162, 75, 0.45)',
                paddingBottom: '2px',
              }}
            >
              book online
            </a>
          </p>
          {/* TODO: Add explicit service pricing table here once supplied */}
        </div>
      </div>
    </section>
  )
}
