'use client'

import { useState, useEffect, useRef } from 'react'
import type { GalleryPhoto } from '@/lib/assets'

type Tab = 'all' | 'shop' | 'work'

const PLACEHOLDER_SLOTS: Array<{ id: string; type: 'shop' | 'work'; label: string; aspect: string }> = [
  { id: 'ph-1', type: 'shop', label: 'The Lounge & Marble Floor (shop-01.jpg)', aspect: '3 / 4' },
  { id: 'ph-2', type: 'work', label: 'Precision Fade (work-01.jpg)', aspect: '1 / 1' },
  { id: 'ph-3', type: 'shop', label: 'Chairs & Brass Mirrors (shop-02.jpg)', aspect: '4 / 3' },
  { id: 'ph-4', type: 'work', label: 'Sharp Beard Lineup (work-02.jpg)', aspect: '3 / 4' },
  { id: 'ph-5', type: 'shop', label: 'Tools on Tray (shop-03.jpg)', aspect: '1 / 1' },
  { id: 'ph-6', type: 'work', label: 'Hot Towel Ritual (work-03.jpg)', aspect: '4 / 3' },
]

export default function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [activeTab, setActiveTab] = useState<Tab>('all')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)

  const hasPhotos = photos.length > 0
  const filteredPhotos = photos.filter((p) => activeTab === 'all' || p.type === activeTab)
  const filteredPlaceholders = PLACEHOLDER_SLOTS.filter((p) => activeTab === 'all' || p.type === activeTab)

  const closeLightbox = () => setLightboxIdx(null)
  const prevLightbox = () =>
    setLightboxIdx((i) => (i !== null && filteredPhotos.length > 0 ? (i - 1 + filteredPhotos.length) % filteredPhotos.length : null))
  const nextLightbox = () =>
    setLightboxIdx((i) => (i !== null && filteredPhotos.length > 0 ? (i + 1) % filteredPhotos.length : null))

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i !== null && filteredPhotos.length > 0
            ? (i - 1 + filteredPhotos.length) % filteredPhotos.length
            : null
        )
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) =>
          i !== null && filteredPhotos.length > 0
            ? (i + 1) % filteredPhotos.length
            : null
        )
      }
    }
    window.addEventListener('keydown', onKey)
    lightboxRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, filteredPhotos.length])

  useEffect(() => {
    document.body.style.overflow = lightboxIdx !== null ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [lightboxIdx])

  const tabs: { key: Tab; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'shop', label: 'The Shop' },
    { key: 'work', label: 'The Work' },
  ]

  const aspectRatios: Record<GalleryPhoto['aspect'], string> = {
    portrait: '3 / 4',
    square: '1 / 1',
    landscape: '4 / 3',
  }

  return (
    <section id="gallery" className="section-pad bg-alt" aria-labelledby="gallery-heading">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
          <p className="eyebrow" style={{ marginBottom: '1rem' }}>Gallery</p>
          <h2
            id="gallery-heading"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              color: 'var(--champagne)',
            }}
          >
            The Shop &amp; The Work
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          className="reveal"
          role="tablist"
          aria-label="Gallery category filter"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.625rem',
            marginBottom: '3rem',
            flexWrap: 'wrap',
          }}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.key)
                  setLightboxIdx(null)
                }}
                style={{
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontSize: '0.6875rem',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  padding: '0.55rem 1.35rem',
                  borderRadius: 'var(--radius)',
                  border: `1px solid ${active ? 'var(--gold)' : 'var(--line)'}`,
                  background: active ? 'rgba(201, 162, 75, 0.14)' : 'transparent',
                  color: active ? 'var(--gold-light)' : 'var(--muted)',
                  cursor: 'pointer',
                  transition: 'all 0.3s var(--ease-out)',
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Real photos OR clearly labeled placeholders */}
        {hasPhotos && filteredPhotos.length > 0 ? (
          <div className="gallery-grid" role="list" aria-label="Shop and haircut gallery">
            {filteredPhotos.map((img, idx) => (
              <div
                key={`${activeTab}-${img.id}`}
                className="gallery-item"
                data-parallax={(idx % 3 === 0 ? 0.35 : idx % 3 === 1 ? -0.25 : 0.15).toString()}
                role="listitem"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View larger image: ${img.alt}`}
                  style={{
                    display: 'block',
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    padding: 0,
                    cursor: 'pointer',
                    textAlign: 'left',
                    position: 'relative',
                    aspectRatio: aspectRatios[img.aspect],
                  }}
                >
                  <picture style={{ display: 'block', width: '100%', height: '100%' }}>
                    {img.avif && <source srcSet={img.avif} type="image/avif" />}
                    {img.webp && <source srcSet={img.webp} type="image/webp" />}
                    <img
                      src={img.fallback}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </picture>
                  <div className="gallery-item-overlay" aria-hidden="true">
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'var(--champagne)',
                      }}
                    >
                      {img.type === 'shop' ? 'The Shop' : 'The Work'}
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <div className="gallery-grid" role="list" aria-label="Gallery photo placeholders">
              {filteredPlaceholders.map((slot, idx) => (
                <div
                  key={`${activeTab}-${slot.id}`}
                  className="gallery-item"
                  data-parallax={(idx % 2 === 0 ? 0.25 : -0.2).toString()}
                  role="listitem"
                  style={{
                    aspectRatio: slot.aspect,
                    borderStyle: 'dashed',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    padding: '1.5rem',
                    textAlign: 'center',
                    cursor: 'default',
                    background:
                      'radial-gradient(circle at 50% 40%, rgba(201, 162, 75, 0.06) 0%, var(--card) 75%)',
                  }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                    style={{ color: 'rgba(201, 162, 75, 0.5)' }}
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span
                    style={{
                      fontFamily: 'var(--font-cormorant), Georgia, serif',
                      fontSize: '1.15rem',
                      color: 'var(--champagne)',
                    }}
                  >
                    {slot.type === 'shop' ? 'The Shop' : 'The Work'}
                  </span>
                  <span className="todo-placeholder">TODO: /assets/photos/{slot.label.match(/\(([^)]+)\)/)?.[1]}</span>
                </div>
              ))}
            </div>
            <p
              className="reveal"
              style={{
                textAlign: 'center',
                color: 'var(--muted)',
                fontSize: '0.8125rem',
                marginTop: '1.75rem',
              }}
            >
              Gallery auto-populates from <code style={{ color: 'var(--gold-light)' }}>/public/assets/photos/</code> (using <code style={{ color: 'var(--gold-light)' }}>shop-*</code> and <code style={{ color: 'var(--gold-light)' }}>work-*</code> files).
            </p>
          </div>
        )}
      </div>

      {/* Accessible keyboard lightbox */}
      {lightboxIdx !== null && filteredPhotos[lightboxIdx] && (
        <div
          ref={lightboxRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${lightboxIdx + 1} of ${filteredPhotos.length}: ${filteredPhotos[lightboxIdx].alt}`}
          tabIndex={-1}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox()
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            className="lightbox-nav prev"
            onClick={prevLightbox}
            aria-label="Previous image"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <picture>
            {filteredPhotos[lightboxIdx].avif && (
              <source srcSet={filteredPhotos[lightboxIdx].avif} type="image/avif" />
            )}
            {filteredPhotos[lightboxIdx].webp && (
              <source srcSet={filteredPhotos[lightboxIdx].webp} type="image/webp" />
            )}
            <img
              src={filteredPhotos[lightboxIdx].fallback}
              alt={filteredPhotos[lightboxIdx].alt}
              style={{
                maxWidth: '88vw',
                maxHeight: '84vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--line)',
              }}
            />
          </picture>

          <button
            type="button"
            className="lightbox-nav next"
            onClick={nextLightbox}
            aria-label="Next image"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div
            style={{
              position: 'absolute',
              bottom: '1.25rem',
              left: '50%',
              transform: 'translateX(-50%)',
              color: 'var(--muted)',
              fontSize: '0.75rem',
              letterSpacing: '0.12em',
            }}
          >
            {lightboxIdx + 1} / {filteredPhotos.length}
          </div>
        </div>
      )}
    </section>
  )
}
