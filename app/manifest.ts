import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Goldcomb Barbershop \u2014 Surrey, BC',
    short_name: 'Goldcomb',
    description:
      'Premium barbershop in Surrey, BC \u2014 precision fades, sharp beard lineups, hot towel shaves, and steam facials.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0A08',
    theme_color: '#0B0A08',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
