import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sai Praveen Korubilli — AI/ML Engineer & Developer',
  description: 'The digital portfolio of Sai Praveen Korubilli — building intelligent products and thoughtful digital experiences.',
  metadataBase: new URL('https://example.com'),
  openGraph: { title: 'Sai Praveen Korubilli', description: 'AI/ML Engineer · Full Stack Developer', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
