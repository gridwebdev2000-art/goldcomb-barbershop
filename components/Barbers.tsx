import Image from 'next/image'
import type { BarberPhotoMap } from '@/lib/assets'
import { BOOKING_URL } from '@/lib/constants'

const barbers = [
  {
    name: 'Raj',
    slug: 'raj',
    desc: 'Precise cuts, listens to exactly what you want.',
  },
  {
    name: 'AK',
    slug: 'ak',
    desc: 'Clean fades and sharp beard lineups.',
  },
  {
    name: 'MJ',
    slug: 'mj',
    desc: 'Consistent fades; flow, texture and layers.',
  },
  {
    name: 'Ryder',
    slug: 'ryder',
    desc: 'Attentive, gets exactly what you asked for.',
  },
  {
    name: 'Amid',
    slug: 'amid',
    desc: 'A guest favourite.',
  },
]

function BarberPlaceholder({ name }: { name: string }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.85rem',
        padding: '1.25rem',
        textAlign: 'center',
        background:
          'radial-gradient(circle at 50% 35%, rgba(201, 162, 75, 0.08) 0%, rgba(15, 13, 9, 0.95) 75%)',
      }}
      aria-label={`Portrait placeholder for ${name}`}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          border: '1px solid rgba(201, 162, 75, 0.38)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontSize: '1.5rem',
          fontWeight: 400,
          letterSpacing: '0.08em',
          color: 'var(--gold-light)',
        }}
        aria-hidden="true"
      >
        {name.slice(0, 2).toUpperCase()}
      </div>
      <span
        style={{
          fontSize: '0.6875rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
        }}
      >
        Portrait Pending
      </span>
      <span className="todo-placeholder">TODO: /assets/team/{name.toLowerCase()}.jpg</span>
    </div>
  )
}

export default function Barbers({ barberPhotos }: { barberPhotos: BarberPhotoMap }) {
  return (
    <section id="barbers" className="section-pad" aria-labelledby="barbers-heading">
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="eyebrow" style={{ marginBottom: '1rem' }}>The Craftsmen</p>
          <h2
            id="barbers-heading"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              color: 'var(--champagne)',
              marginBottom: '1rem',
            }}
          >
            Meet the Barbers
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9375rem', maxWidth: '42ch', margin: '0 auto' }}>
            Guests request them by name. Choose your barber when reserving your chair.
          </p>
        </div>

        <div className="barbers-grid" role="list">
          {barbers.map((barber, index) => {
            const photoSrc = barberPhotos[barber.slug]
            return (
              <article
                key={barber.slug}
                className={`reveal reveal-delay-${(index % 5) + 1} card-hover`}
                role="listitem"
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div className="barber-img">
                  {photoSrc ? (
                    <Image
                      src={photoSrc}
                      alt={`${barber.name}, barber at Goldcomb Barbershop`}
                      fill
                      sizes="(max-width: 559px) 100vw, (max-width: 899px) 50vw, (max-width: 1199px) 33vw, 20vw"
                      style={{ objectFit: 'cover' }}
                      loading="lazy"
                    />
                  ) : (
                    <BarberPlaceholder name={barber.name} />
                  )}
                </div>

                <div
                  style={{
                    padding: '1.5rem',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.125rem',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-cormorant), Georgia, serif',
                        fontSize: '1.65rem',
                        fontWeight: 500,
                        color: 'var(--champagne)',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {barber.name}
                    </h3>
                    <div
                      style={{
                        width: '28px',
                        height: '1px',
                        background: 'var(--gold)',
                        margin: '0.55rem 0 0.75rem',
                        opacity: 0.7,
                      }}
                      aria-hidden="true"
                    />
                    <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                      {barber.desc}
                    </p>
                  </div>

                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost magnetic-btn"
                    style={{ marginTop: 'auto', width: '100%', padding: '0.8rem 1rem' }}
                    aria-label={`Book an appointment with ${barber.name}`}
                  >
                    Book with {barber.name}
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
