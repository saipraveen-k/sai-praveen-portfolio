'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, FileText, Search } from 'lucide-react'
import { openCommandPalette } from '@/components/ui/CommandPalette'
import { profile } from '@/data/profile'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-primary/95 backdrop-blur-md border-b border-ivory/[0.07]'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-wide h-full flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Sai Praveen Korubilli — Home"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-signal p-[1.5px] transition-transform duration-300 group-hover:rotate-6">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-primary">
                <span className="font-sans text-sm font-semibold text-gradient" aria-hidden="true">
                  SP
                </span>
              </div>
            </div>
            <span className="font-sans text-sm font-medium tracking-tight text-ivory/80 group-hover:text-ivory transition-colors duration-300">
              Sai Praveen
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1 rounded-full border border-ivory/[0.08] bg-secondary/60 p-1 backdrop-blur-md" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative block rounded-full px-4 py-1.5 font-sans text-[0.8rem] transition-colors duration-200 ${
                    isActive(link.href) ? 'text-ivory' : 'text-muted hover:text-ivory'
                  }`}
                >
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-ivory/[0.08] ring-1 ring-inset ring-gold/40"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Command palette trigger */}
          <div className="flex items-center gap-2">
            <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Search the site (Ctrl or Command + K)"
            className="inline-flex items-center gap-2 rounded-full border border-ivory/[0.1] bg-secondary/60 px-3 py-1.5 font-sans text-[0.8rem] text-muted backdrop-blur-md transition-colors hover:border-gold/50 hover:text-ivory"
          >
            <Search size={13} />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden sm:inline rounded border border-ivory/10 px-1 font-mono text-[0.65rem]">⌘K</kbd>
          </button>
          {/* Resume (desktop) */}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-signal p-[1px] transition-shadow duration-300 hover:shadow-[0_0_24px_-4px_rgba(156,140,255,0.8)]"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 font-sans text-[0.8rem] text-ivory">
              <FileText size={13} className="text-signal" />
              Resume
            </span>
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden text-muted hover:text-ivory transition-colors p-1"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-primary flex flex-col pt-[72px]"
          >
            <nav className="container-wide w-full py-10 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-4 border-b border-ivory/[0.06] font-sans text-3xl font-semibold tracking-tight transition-colors duration-200 ${
                      isActive(link.href) ? 'text-ivory' : 'text-muted hover:text-ivory'
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="ml-3 inline-block h-2 w-2 rounded-full bg-signal align-middle" />
                    )}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.2 }}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-signal px-6 py-3.5 font-sans text-base font-medium text-primary"
              >
                <FileText size={16} />
                View resume
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
