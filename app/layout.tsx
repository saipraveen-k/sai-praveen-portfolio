import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import Effects from '@/components/fx/Effects'
import CommandPalette from '@/components/ui/CommandPalette'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://saipraveen.dev'

export const metadata: Metadata = {
  title: {
    template: '%s | Sai Praveen Korubilli',
    default: 'Sai Praveen Korubilli — AI/ML Engineer & Full Stack Developer',
  },
  description:
    'AI/ML Engineer and Full Stack Developer passionate about building intelligent systems, AI-powered products, and scalable digital experiences. Based in Andhra Pradesh, India.',
  authors: [{ name: 'Sai Praveen Korubilli', url: siteUrl }],
  creator: 'Sai Praveen Korubilli',
  metadataBase: new URL(siteUrl),
  keywords: [
    'AI Engineer',
    'ML Engineer',
    'Full Stack Developer',
    'Machine Learning',
    'Generative AI',
    'Agentic AI',
    'Next.js',
    'Python',
    'Sai Praveen Korubilli',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Sai Praveen Korubilli',
    title: 'Sai Praveen Korubilli — AI/ML Engineer & Full Stack Developer',
    description:
      'AI/ML Engineer and Full Stack Developer passionate about building intelligent systems, AI-powered products, and scalable digital experiences.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sai Praveen Korubilli — AI/ML Engineer & Full Stack Developer',
    description:
      'AI/ML Engineer and Full Stack Developer passionate about building intelligent systems, AI-powered products, and scalable digital experiences.',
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
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090B12',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body className="bg-primary text-ivory antialiased min-h-screen">
        <Effects />
        <CommandPalette />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
