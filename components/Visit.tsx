'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { ADDRESS, BOOKING_URL, PHONE_DISPLAY, PHONE_HREF, WEEKLY_HOURS } from '@/lib/constants'

const MAPS_DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=1881+152+St+Unit+123+Surrey+BC+V4A+9Y9'
const MAPS_EMBED =
  'https://maps.google.com/maps?q=1881%20152%20St,%20Surrey,%20BC%20V4A%209Y9&t=&z=16&ie=UTF8&iwloc=&output=embed'

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.07 9.81a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 2 .93h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L6.09 8.73a16 16 0 0 0 6.18 6.18l1.17-1.17a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function LazyMap({ hidden }: { hidden?: boolean }) {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="map-wrap">
      {loaded ? (
        <iframe
          src={MAPS_EMBED}
          width="600"
          height="450"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Goldcomb Barbershop location map \u2014 1881 152 St, Unit 123, Surrey, BC"
          aria-label="Google Map showing Goldcomb Barbershop at 1881 152 St, Unit 123, Surrey, BC"
          style={hidden ? { visibility: 'hidden' } : undefined}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'var(--card)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--muted)',
            fontSize: '0.875rem',
          }}
          aria-hidden="true"
        >
          Loading map&hellip;
        </div>
      )}
    </div>
  )
}

export default function Visit() {
  const [todayIdx, setTodayIdx] = useState<number | null>(null)
  const [qrExpanded, setQrExpanded] = useState(false)

  useEffect(() => {
    setTodayIdx(new Date().getDay())
  }, [])

  useEffect(() => {
    if (!qrExpanded) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrExpanded(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [qrExpanded])

  return (
    <section id="visit" className="section-pad bg-alt" aria-labelledby="visit-heading">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="eyebrow" style={{ marginBottom: '1rem' }}>Find Us</p>
          <h2
            id="visit-heading"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              color: 'var(--champagne)',
            }}
          >
            Visit Us
          </h2>
        </div>

        <div className="visit-grid">
          {/* Left column: Address, Phone, Hours, CTAs */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              style={{
                background: 'var(--card)',
                border: '1px solid var(--line)',
                borderRadius: 'var(--radius)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              {/* Address */}
              <div style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                <PinIcon />
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.35rem', fontSize: '0.6875rem' }}>Location</p>
                  <address style={{ fontStyle: 'normal' }}>
                    <p style={{ color: 'var(--champagne)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                      {ADDRESS.street}<br />
                      {ADDRESS.city}, {ADDRESS.region} {ADDRESS.postalCode}
                    </p>
                  </address>
                </div>
              </div>

              <div className="hairline" aria-hidden="true" />

              {/* Phone */}
              <div style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                <PhoneIcon />
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.35rem', fontSize: '0.6875rem' }}>Phone</p>
                  <a
                    href={PHONE_HREF}
                    style={{ color: 'var(--champagne)', fontSize: '0.9375rem', textDecoration: 'none', borderBottom: '1px solid rgba(201,162,75,0.4)', paddingBottom: '1px' }}
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="hairline" aria-hidden="true" />

              {/* Hours */}
              <div style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                <ClockIcon />
                <div style={{ width: '100%' }}>
                  <p className="eyebrow" style={{ marginBottom: '0.75rem', fontSize: '0.6875rem' }}>Hours</p>
                  <dl className="hours-list" aria-label="Weekly opening hours">
                    {WEEKLY_HOURS.map((h) => {
                      const isToday = todayIdx === h.dayIndex
                      return (
                        <div key={h.day} className={`hours-row${isToday ? ' today' : ''}`}>
                          <dt>{h.day}</dt>
                          <dd>{h.hours}</dd>
                        </div>
                      )
                    })}
                  </dl>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem' }}>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold magnetic-btn"
                aria-label="Book online at Goldcomb Barbershop"
              >
                <span>Book Online</span>
              </a>
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                aria-label="Get directions to Goldcomb Barbershop"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Right column: Map + Complimentary Parking QR */}
          <div className="reveal reveal-delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <LazyMap hidden={qrExpanded} />

            {/* Complimentary Guest Parking QR */}
            <div className="parking-card">
              <button
                type="button"
                className="parking-qr-frame"
                onClick={() => setQrExpanded(true)}
                aria-label="Enlarge complimentary parking QR code"
              >
                <Image
                  src="/assets/parking-qr.jpg"
                  alt="Scan this QR code for complimentary parking at Goldcomb Barbershop"
                  width={108}
                  height={108}
                  style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '2px' }}
                />
              </button>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="eyebrow" style={{ marginBottom: '0.45rem' }}>
                  Complimentary Parking
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-cormorant), Georgia, serif',
                    fontSize: '1.5rem',
                    fontWeight: 400,
                    color: 'var(--champagne)',
                    marginBottom: '0.45rem',
                  }}
                >
                  Free Guest Parking QR
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                  Scan upon arrival at {ADDRESS.street} to register complimentary parking during your appointment.
                </p>
                <button
                  type="button"
                  onClick={() => setQrExpanded(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--gold-light)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    borderBottom: '1px solid rgba(201, 162, 75, 0.4)',
                    paddingBottom: '2px',
                  }}
                >
                  Tap to enlarge QR
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Lightbox Modal for easy scanning (portaled to body to escape section stacking context) */}
      {qrExpanded &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Complimentary Guest Parking QR Code"
            onClick={(e) => {
              if (e.target === e.currentTarget) setQrExpanded(false)
            }}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setQrExpanded(false)}
              aria-label="Close QR code modal"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div
              style={{
                background: 'var(--card)',
                border: '1px solid var(--line)',
                borderRadius: 'var(--radius)',
                padding: '2rem',
                textAlign: 'center',
                maxWidth: '340px',
                width: '100%',
              }}
            >
              <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>Complimentary Parking</p>
              <h3
                style={{
                  fontFamily: 'var(--font-cormorant), Georgia, serif',
                  fontSize: '1.6rem',
                  color: 'var(--champagne)',
                  marginBottom: '1.25rem',
                }}
              >
                Scan to Register
              </h3>
              <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '3px', display: 'inline-block', marginBottom: '1rem' }}>
                <Image
                  src="/assets/parking-qr.jpg"
                  alt="Complimentary guest parking QR code for Goldcomb Barbershop"
                  width={240}
                  height={240}
                  style={{ display: 'block', width: '220px', height: 'auto' }}
                />
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '0.8125rem' }}>
                {ADDRESS.street}, {ADDRESS.city}, {ADDRESS.region}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
