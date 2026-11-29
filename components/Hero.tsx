'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { BOOKING_URL } from '@/lib/constants'

const POSTER_SRC = '/assets/video/hero-poster.jpg'

interface HeroProps {
  hasWebm: boolean
  hasPoster: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  life: number
  maxLife: number
}

function initParticles(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const MAX_PARTICLES = 28
  const particles: Particle[] = []
  let animId = 0
  let paused = document.hidden

  const rand = (min: number, max: number) => Math.random() * (max - min) + min

  const spawn = (initial = false): Particle => ({
    x: rand(0, canvas.width),
    y: initial ? rand(0, canvas.height) : rand(canvas.height * 0.4, canvas.height),
    vx: rand(-0.22, 0.22),
    vy: rand(-0.55, -0.15),
    size: rand(0.9, 2.2),
    life: initial ? rand(0, 120) : 0,
    maxLife: rand(140, 260),
  })

  for (let i = 0; i < MAX_PARTICLES; i++) {
    particles.push(spawn(true))
  }

  const loop = () => {
    if (!paused) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.life++
        p.x += p.vx
        p.y += p.vy
        const progress = p.life / p.maxLife
        const alpha =
          progress < 0.2
            ? progress / 0.2
            : progress > 0.8
              ? (1 - progress) / 0.2
              : 1

        ctx.globalAlpha = Math.max(0, alpha * 0.48)
        ctx.fillStyle = '#E6C878'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()

        if (p.life >= p.maxLife) particles[i] = spawn(false)
      }
      ctx.globalAlpha = 1
    }
    animId = requestAnimationFrame(loop)
  }

  animId = requestAnimationFrame(loop)

  const onVisibility = () => {
    paused = document.hidden
  }
  document.addEventListener('visibilitychange', onVisibility)

  return () => {
    cancelAnimationFrame(animId)
    document.removeEventListener('visibilitychange', onVisibility)
  }
}

export default function Hero({ hasWebm, hasPoster }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const backdropVideoRef = useRef<HTMLVideoElement>(null)
  const sharpVideoRef = useRef<HTMLVideoElement>(null)
  const [posterOnly, setPosterOnly] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })
    const cleanup = initParticles(canvas)

    return () => {
      cleanup()
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // @ts-expect-error connection API is non-standard
    const saveData = Boolean(navigator.connection?.saveData)

    if (reducedMotion || saveData) {
      setPosterOnly(true)
      ;[backdropVideoRef.current, sharpVideoRef.current].forEach((v) => {
        if (v) {
          v.pause()
          v.removeAttribute('autoplay')
        }
      })
      return
    }

    const sharp = sharpVideoRef.current
    if (sharp) {
      const playPromise = sharp.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setPosterOnly(true)
        })
      }
    }
  }, [])

  const words = [
    { text: 'Not', delay: '0.95s', gold: false },
    { text: 'Your', delay: '1.05s', gold: false },
    { text: 'Average', delay: '1.15s', gold: false },
    { text: 'Barbershop', delay: '1.25s', gold: true },
  ]

  return (
    <section
      id="hero"
      className="hero"
      aria-label="Goldcomb Barbershop &mdash; Premium grooming in Surrey, BC"
    >
      {/* Blurred full-bleed backdrop on landscape viewports */}
      <div className="hero-backdrop" aria-hidden="true">
        {posterOnly && hasPoster ? (
          <Image src={POSTER_SRC} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
        ) : (
          <video
            ref={backdropVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={hasPoster ? POSTER_SRC : undefined}
            aria-hidden="true"
            tabIndex={-1}
          >
            {hasWebm && <source src="/assets/video/hero.webm" type="video/webm" />}
            <source src="/assets/video/hero.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      {/* Sharp portrait video centered & feathered on desktop, cover on mobile */}
      <div className="hero-video-wrap" aria-hidden="true">
        {posterOnly && hasPoster ? (
          <Image src={POSTER_SRC} alt="" width={478} height={640} priority sizes="100vw" />
        ) : (
          <video
            ref={sharpVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={hasPoster ? POSTER_SRC : undefined}
            aria-hidden="true"
            tabIndex={-1}
          >
            {hasWebm && <source src="/assets/video/hero.webm" type="video/webm" />}
            <source src="/assets/video/hero.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      {/* Floating gold dust particles */}
      <canvas
        ref={canvasRef}
        id="particles-canvas"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
          width: '100%',
          height: '100%',
        }}
        aria-hidden="true"
      />

      {/* Warm cinematic vignette */}
      <div className="hero-vignette" aria-hidden="true" />

      {/* Centered content */}
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow">Barbershop &middot; Surrey, BC</p>

        <h1 className="hero-headline" aria-label="Not Your Average Barbershop">
          {words.map((word, i) => (
            <span
              key={word.text}
              className="hero-word"
              style={{ marginRight: i < words.length - 1 ? '0.28em' : 0 }}
            >
              <span
                className={`hero-word-inner${word.gold ? ' gold' : ''}`}
                style={{ animationDelay: word.delay }}
              >
                {word.text}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-sub">
          Precision fades, sharp beard lineups and hot towel shaves, delivered
          unhurried in a space that feels more like a spa than a shop.
        </p>

        <div className="hero-buttons">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold magnetic-btn"
            aria-label="Book your cut at Goldcomb Barbershop"
          >
            <span>Book Your Cut</span>
          </a>
          <a
            href="tel:+12365472846"
            className="btn-ghost magnetic-btn"
            aria-label="Call Goldcomb Barbershop at (236) 547-2846"
          >
            Call (236) 547-2846
          </a>
        </div>

        <div
          className="hero-rating"
          role="img"
          aria-label="Rated highly on Google with 916 reviews"
        >
          <span className="stars" aria-hidden="true">★★★★★</span>
          <span>916 Google reviews</span>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
