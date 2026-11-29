import Link from 'next/link'
import { Github, Linkedin, ExternalLink } from 'lucide-react'
import { profile } from '@/data/profile'

const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Contact', href: '/contact' },
]

const socialLinks = [
  {
    label: 'GitHub',
    href: profile.github,
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: 'Unstop',
    href: profile.unstop,
    icon: ExternalLink,
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-ivory/[0.07] bg-primary">
      <div className="container-wide py-12 md:py-16">
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-ivory/[0.07]">
          {/* Brand */}
          <div className="max-w-xs">
            <Link
              href="/"
              className="flex items-center gap-3 group mb-4"
              aria-label="Sai Praveen Korubilli — Home"
            >
              <div className="w-8 h-8 border border-gold/50 flex items-center justify-center group-hover:border-gold transition-colors duration-300">
                <span className="font-serif text-gold text-sm font-medium">S</span>
              </div>
              <span className="font-mono text-xs tracking-widest uppercase text-muted group-hover:text-ivory transition-colors duration-300">
                Sai Praveen
              </span>
            </Link>
            <p className="font-sans text-sm text-muted leading-relaxed">
              AI/ML Engineer and Full Stack Developer building intelligent systems and
              digital experiences.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-3">
            <span className="label-text mb-1">Navigation</span>
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm text-muted hover:text-ivory transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <span className="label-text mb-1">Connect</span>
            {socialLinks.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-sans text-sm text-muted hover:text-ivory transition-colors duration-200"
                >
                  <Icon size={14} />
                  {s.label}
                </a>
              )
            })}
            <a
              href={`mailto:${profile.email}`}
              className="font-sans text-sm text-muted hover:text-ivory transition-colors duration-200"
            >
              {profile.email}
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-2xs text-muted tracking-wider">
            © {currentYear} Sai Praveen Korubilli. All rights reserved.
          </p>
          <p className="font-mono text-2xs text-muted/60 tracking-wider">
            Andhra Pradesh, India
          </p>
        </div>
      </div>
    </footer>
  )
}
