'use client'

import { useEffect, useState } from 'react'
import { BOOKING_URL } from '@/lib/constants'

const NAV_LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#barbers', label: 'Barbers' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        id="site-header"
        className={scrolled ? 'scrolled' : ''}
        role="banner"
      >
        <a
          href="#hero"
          className="header-wordmark"
          aria-label="Goldcomb Barbershop &mdash; back to top"
        >
          Goldcomb
        </a>

        <nav className="header-nav" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold magnetic-btn header-book-btn"
          aria-label="Book online at Goldcomb Barbershop"
        >
          <span>Book Online</span>
        </a>

        <button
          type="button"
          className={`hamburger${menuOpen ? ' open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <nav
        id="mobile-nav"
        className={`mobile-nav${menuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="mobile-nav-link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            {l.label}
          </a>
        ))}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
          style={{ marginTop: '0.75rem' }}
        >
          <span>Book Online</span>
        </a>
      </nav>

      <div className="mobile-book-bar" aria-label="Mobile quick booking bar">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{ width: '100%' }}
          aria-label="Book your cut at Goldcomb Barbershop"
        >
          <span>Book Your Cut</span>
        </a>
      </div>
    </>
  )
}
