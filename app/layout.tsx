import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { BOOKING_URL, SITE_URL } from '@/lib/constants'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0A08',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Goldcomb Barbershop | Barbershop in Surrey, BC',
  description:
    'Goldcomb Barbershop in South Surrey, BC (1881 152 St, Unit 123). Precision fades, sharp beard lineups, hot towel shaves, and steam facials. Open 7 days from 10 a.m.',
  keywords: [
    'barbershop Surrey BC',
    'barbershop South Surrey',
    'best barbershop in Surrey BC',
    'fades Surrey BC',
    'skin fade Surrey',
    'beard lineup Surrey',
    'hot towel shave Surrey BC',
    'mens haircut Surrey BC',
    'kids haircut Surrey BC',
    'Goldcomb Barbershop',
    '1881 152 St Surrey barbershop',
  ],
  authors: [{ name: 'Goldcomb Barbershop' }],
  creator: 'Goldcomb Barbershop',
  publisher: 'Goldcomb Barbershop',
  category: 'Grooming & Barbershop',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Goldcomb Barbershop | Barbershop in Surrey, BC',
    description:
      'Precision fades, sharp beard lineups and hot towel shaves \u2014 delivered unhurried in a space that feels more like a spa than a shop.',
    url: `${SITE_URL}/`,
    siteName: 'Goldcomb Barbershop',
    images: [
      {
        url: '/assets/video/hero-poster.jpg',
        width: 478,
        height: 640,
        alt: 'Goldcomb Barbershop \u2014 luxury grooming lounge in Surrey, BC',
      },
    ],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Goldcomb Barbershop | Barbershop in Surrey, BC',
    description:
      'Precision fades, beard lineups, hot towel shaves and steam facials in Surrey, BC. Open daily from 10 a.m.',
    images: ['/assets/video/hero-poster.jpg'],
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

// Note: AggregateRating intentionally omitted until an exact rating score is provided.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['HairSalon', 'LocalBusiness'],
  '@id': `${SITE_URL}/#barbershop`,
  name: 'Goldcomb Barbershop',
  description:
    'Premium barbershop in Surrey, BC offering precision fades, beard lineups, hot towel shaves, steam facials, hair wash, and kids haircuts.',
  url: `${SITE_URL}/`,
  telephone: '+12365472846',
  image: `${SITE_URL}/assets/video/hero-poster.jpg`,
  hasMap:
    'https://www.google.com/maps/search/?api=1&query=Goldcomb+Barbershop+1881+152+St+Surrey+BC',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1881 152 St, Unit 123',
    addressLocality: 'Surrey',
    addressRegion: 'BC',
    postalCode: 'V4A 9Y9',
    addressCountry: 'CA',
  },
  areaServed: [
    { '@type': 'City', name: 'Surrey' },
    { '@type': 'Place', name: 'South Surrey' },
    { '@type': 'City', name: 'White Rock' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '10:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '10:00',
      closes: '18:00',
    },
  ],
  amenityFeature: [
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Complimentary Guest Parking (QR Scan)',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Complimentary Sparkling Water, Coffee & Cold Drinks',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Kids Welcome',
      value: true,
    },
  ],
  potentialAction: {
    '@type': 'ReserveAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: BOOKING_URL,
      actionPlatform: [
        'http://schema.org/DesktopWebPlatform',
        'http://schema.org/MobileWebPlatform',
      ],
    },
    result: {
      '@type': 'Reservation',
      name: 'Barbershop Appointment',
    },
  },
}

const preloaderCheckScript = `
(function() {
  try {
    var skip = sessionStorage.getItem('goldcomb_visited') === '1' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (skip) {
      document.documentElement.setAttribute('data-skip-preloader', 'true');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-skip-preloader', 'true');
  }
})();
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} grain`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderCheckScript }} />
        <noscript>
          <style>{`#preloader { display: none !important; }`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
