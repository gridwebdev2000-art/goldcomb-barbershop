import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF, ADDRESS } from '@/lib/constants'

const NAV_LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#barbers', label: 'Barbers' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

function GoldCombMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" style={{ color: 'var(--gold)' }}>
      <rect x="2" y="7" width="20" height="4" rx="1" />
      <line x1="5" y1="11" x2="5" y2="19" />
      <line x1="8.5" y1="11" x2="8.5" y2="19" />
      <line x1="12" y1="11" x2="12" y2="19" />
      <line x1="15.5" y1="11" x2="15.5" y2="19" />
      <line x1="19" y1="11" x2="19" y2="19" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer" role="contentinfo" aria-label="Site footer">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
            gap: '3rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <GoldCombMark />
              <span
                style={{
                  fontFamily: 'var(--font-cormorant), Georgia, serif',
                  fontSize: '1.25rem',
                  fontWeight: 400,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--champagne)',
                }}
              >
                Goldcomb
              </span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.65, maxWidth: '28ch' }}>
              A refined grooming house in Surrey, BC &mdash; unhurried appointments,
              precision cuts, and spa-calibre comfort.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow" style={{ color: 'var(--muted)', marginBottom: '1rem', letterSpacing: '0.2em' }}>
              Navigate
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="footer-link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow" style={{ color: 'var(--muted)', marginBottom: '1rem', letterSpacing: '0.2em' }}>
              Contact
            </p>
            <address style={{ fontStyle: 'normal', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <span style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>{ADDRESS.street}</span>
              <span style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>{ADDRESS.city}, {ADDRESS.region} {ADDRESS.postalCode}</span>
              <a
                href={PHONE_HREF}
                className="footer-link"
                style={{ marginTop: '0.25rem', display: 'inline-block' }}
              >
                {PHONE_DISPLAY}
              </a>
            </address>

            <div style={{ marginTop: '1.5rem' }}>
              <p className="eyebrow" style={{ color: 'var(--muted)', marginBottom: '0.75rem', letterSpacing: '0.2em' }}>
                Social
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="todo-placeholder">TODO: Instagram link</span>
                <span className="todo-placeholder">TODO: Facebook link</span>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow" style={{ color: 'var(--muted)', marginBottom: '1rem', letterSpacing: '0.2em' }}>
              Reserve
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold magnetic-btn"
              aria-label="Book your appointment at Goldcomb Barbershop"
            >
              <span>Book Online</span>
            </a>
          </div>
        </div>

        <div
          style={{
            paddingTop: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <p style={{ color: 'var(--muted)', fontSize: '0.75rem', letterSpacing: '0.03em' }}>
            &copy; {year} Goldcomb Barbershop &middot; Surrey, British Columbia
          </p>
          <span
            style={{
              color: 'var(--muted)',
              fontSize: '0.75rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <span style={{ color: 'var(--gold)', fontSize: '0.7rem' }} aria-hidden="true">
              &#9733;&#9733;&#9733;&#9733;&#9733;
            </span>
            916 Google reviews
          </span>
        </div>
      </div>
    </footer>
  )
}
