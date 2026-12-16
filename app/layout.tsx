import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const description = 'Tesla and Rivian specialists in Kamloops, BC. Pre-owned EVs, plus EV service, parts and repairs. Part of CRU-Tech Auto. Call 250-828-8761.'

export const metadata: Metadata = {
  metadataBase: new URL('https://theevstore.ca'),
  title: 'The EV Store | Tesla & Rivian Specialists in Kamloops',
  description,
  keywords: 'Tesla, Rivian, used Tesla, used Rivian, EV, electric vehicles, Kamloops, Model 3, Model Y, Model S, Model X, R1T, R1S',
  openGraph: {
    title: 'The EV Store | Tesla & Rivian Specialists in Kamloops',
    description,
    url: 'https://theevstore.ca',
    siteName: 'The EV Store',
    locale: 'en_CA',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'The EV Store, Kamloops' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
