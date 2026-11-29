import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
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
  themeColor: '#171918',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-primary text-ivory antialiased min-h-screen">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
