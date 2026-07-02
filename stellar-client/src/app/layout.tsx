import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Stellar Client — PvP.Redefined | Best Minecraft PvP Client',
    template: '%s | Stellar Client',
  },
  description: 'Stellar Client is a high-performance Minecraft PvP client with built-in mods, cosmetics, FPS boost, and customizable HUD. Join 500,000+ players dominating the competition.',
  keywords: [
    'Minecraft',
    'PvP client',
    'Lunar Client alternative',
    'Minecraft mods',
    'FPS boost',
    'Keystrokes',
    'CPS counter',
    'Reach display',
    'Capes',
    'Cosmetics',
  ],
  authors: [{ name: 'Stellar Client Team' }],
  creator: 'Stellar Client Team',
  publisher: 'Stellar Client',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://stellarclient.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stellarclient.dev',
    siteName: 'Stellar Client',
    title: 'Stellar Client — PvP.Redefined',
    description: 'The ultimate Minecraft PvP client with built-in mods, cosmetics, and maximum FPS.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Stellar Client - PvP.Redefined',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stellar Client — PvP.Redefined',
    description: 'The ultimate Minecraft PvP client with built-in mods, cosmetics, and maximum FPS.',
    images: ['/og-image.png'],
    creator: '@stellarclient',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Stellar Client',
              applicationCategory: 'GameApplication',
              operatingSystem: 'Windows, macOS, Linux',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
              },
              description: 'High-performance Minecraft PvP client with built-in mods, cosmetics, and FPS boost.',
              url: 'https://stellarclient.dev',
              logo: 'https://stellarclient.dev/logo.png',
              screenshot: 'https://stellarclient.dev/screenshot.png',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '12450',
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-stellar-500 focus:text-white focus:rounded-xl focus:shadow-lg">
          Skip to main content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}