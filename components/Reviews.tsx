'use client'

import { useEffect, useRef, useState } from 'react'

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Goldcomb+Barbershop+1881+152+St+Surrey+BC'

const reviews = [
  {
    text: 'Simply first class and divine establishment. The ultimate barber experience.',
    name: 'Peter L.',
  },
  {
    text: "Excellent service. The atmosphere is amazing, it's not an average barbershop.",
    name: 'Shamsher H.',
  },
  {
    text: "AK is hands down the best barber I've been to. The fade was clean, the beard lineup was sharp and precise.",
    name: 'Upendra S.',
  },
  {
    text: 'MJ always gets me right. Super consistent with the fades, takes his time with the details.',
    name: 'Ryder Q.',
  },
  {
    text: 'I was in town for a wedding and managed to book a same-day appointment. I left looking fresh.',
    name: 'Max F.',
  },
  {
    text: 'I brought both of my sons here for haircuts and could not be happier.',
    name: 'Varinder J.',
  },
  {
    text: 'They really think of everything: soothing eye patches, steam towels for the face, and a hair wash.',
    name: 'Kolby H.',
  },
  {
    text: 'Lush atmosphere and top notch treatment. Steamed hot towels and a nice wash, at a very reasonable price.',
    name: 'Daniel N.',
  },
  {
    text: 'Very professional and skillful, basically a spa haircut all in one.',
    name: 'Pete C.',
  },
]

function useCounter(target: number, duration = 1600) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target)
      return
    }

    let start: number | null = null
    let rafId = 0
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [started, target, duration])

  return { count, ref }
}

export default function Reviews() {
  const { count, ref: counterRef } = useCounter(916)
  const viewportRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const offsetRef = useRef(0)

  // GPU translate3d smooth marquee on desktop, pauses on hover/touch/tab hide
  useEffect(() => {
    const inner = innerRef.current
    if (!inner) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime)
      lastTime = now

      if (!isPaused && !document.hidden) {
        const halfWidth = inner.scrollWidth / 2
        if (halfWidth > 0) {
          offsetRef.current += 0.038 * dt
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth
          }
          inner.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isPaused])

  const nudge = (dir: -1 | 1) => {
    const inner = innerRef.current
    if (!inner) return
    const halfWidth = inner.scrollWidth / 2
    if (!halfWidth) return
    offsetRef.current = (offsetRef.current + dir * 340 + halfWidth) % halfWidth
    inner.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`
  }

  return (
    <section id="reviews" className="section-pad" aria-labelledby="reviews-heading">
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.25rem' }}>
          <p className="eyebrow" style={{ marginBottom: '1rem' }}>Guest Words</p>
          <h2
            id="reviews-heading"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              color: 'var(--champagne)',
              marginBottom: '2rem',
            }}
          >
            What Our Guests Say
          </h2>

          <div
            ref={counterRef}
            style={{ textAlign: 'center', marginBottom: '1rem' }}
            aria-label="916 Google reviews"
          >
            <div className="review-counter" aria-hidden="true">
              {count}
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                marginTop: '0.625rem',
              }}
            >
              <span style={{ color: 'var(--gold-light)', fontSize: '1.125rem', letterSpacing: '0.12em' }} aria-hidden="true">
                ★★★★★
              </span>
              <span
                style={{
                  color: 'var(--muted)',
                  fontSize: '0.875rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Google reviews
              </span>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '0.5rem',
            marginBottom: '1rem',
          }}
        >
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Previous review"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              color: 'var(--champagne)',
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: 'var(--radius)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Next review"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              color: 'var(--champagne)',
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: 'var(--radius)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Marquee / swipe viewport */}
        <div
          ref={viewportRef}
          className="review-viewport reveal"
          style={{ marginBottom: '3rem' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div ref={innerRef} className="review-track-inner" role="list" aria-label="Verified guest reviews">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="review-card"
                role="listitem"
                aria-label={`Review by ${review.name}`}
              >
                <div>
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.25rem' }} aria-label="5 stars" role="img">
                    {[0, 1, 2, 3, 4].map((si) => (
                      <span key={si} style={{ color: 'var(--gold)', fontSize: '0.875rem' }} aria-hidden="true">
                        ★
                      </span>
                    ))}
                  </div>
                  <blockquote style={{ margin: 0 }}>
                    <p
                      style={{
                        fontFamily: 'var(--font-cormorant), Georgia, serif',
                        fontSize: '1.25rem',
                        fontWeight: 400,
                        fontStyle: 'italic',
                        color: 'var(--champagne)',
                        lineHeight: 1.5,
                        marginBottom: '1.5rem',
                      }}
                    >
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </blockquote>
                </div>
                <footer
                  style={{
                    color: 'var(--gold)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  — {review.name}
                </footer>
              </article>
            ))}

            {/* Duplicate set purely for seamless loop (hidden from screen readers) */}
            {reviews.map((review) => (
              <article
                key={`${review.name}-dup`}
                className="review-card"
                aria-hidden="true"
              >
                <div>
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.25rem' }}>
                    {[0, 1, 2, 3, 4].map((si) => (
                      <span key={si} style={{ color: 'var(--gold)', fontSize: '0.875rem' }}>★</span>
                    ))}
                  </div>
                  <p
                    style={{
                      fontFamily: 'var(--font-cormorant), Georgia, serif',
                      fontSize: '1.25rem',
                      fontWeight: 400,
                      fontStyle: 'italic',
                      color: 'var(--champagne)',
                      lineHeight: 1.5,
                      marginBottom: '1.5rem',
                    }}
                  >
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div
                  style={{
                    color: 'var(--gold)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  — {review.name}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="reveal" style={{ textAlign: 'center' }}>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost magnetic-btn"
            aria-label="Read all Goldcomb Barbershop reviews on Google"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  )
}
