'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Linkedin, MapPin, ArrowRight, ExternalLink } from 'lucide-react'
import { profile } from '@/data/profile'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut' as const, delay },
})

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-[72px] overflow-hidden"
      aria-label="Introduction"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(234,230,220,1) 1px, transparent 1px), linear-gradient(90deg, rgba(234,230,220,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage:
            'linear-gradient(to bottom, transparent, black 20%, black 70%, transparent)',
        }}
      />

      {/* Subtle warm radial glow */}
      <div
        className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-[0.04]"
        style={{
          background: 'radial-gradient(circle, rgba(197,164,110,1), transparent 70%)',
        }}
      />

      <div className="container-wide relative z-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-16 lg:gap-20 items-center">
          {/* Left: Copy */}
          <div>
            {/* Eyebrow */}
            <motion.div
              {...fadeUp(0)}
              className="flex items-center gap-3 mb-8"
            >
              <span className="inline-block w-8 h-px bg-gold opacity-60" />
              <span className="label-text">{profile.eyebrow}</span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              {...fadeUp(0.1)}
              className="font-serif font-normal text-ivory leading-[1.05] mb-7"
              style={{
                fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
                letterSpacing: '-0.03em',
              }}
            >
              Building
              <br />
              <span className="italic text-gold/90">intelligent</span> systems.
              <br />
              Creating digital
              <br />
              experiences.
            </motion.h1>

            {/* Supporting paragraph */}
            <motion.p
              {...fadeUp(0.2)}
              className="font-sans text-base md:text-lg text-muted leading-relaxed max-w-lg mb-10"
            >
              {profile.heroParagraph}
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.3)}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-ivory text-primary font-sans text-sm font-medium hover:bg-gold transition-colors duration-200 group"
              >
                Explore Projects
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-ivory/20 text-ivory font-sans text-sm hover:border-ivory/50 transition-colors duration-200"
              >
                Get in Touch
              </Link>
            </motion.div>

            {/* Location + Socials */}
            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-wrap items-center gap-5"
            >
              <span className="flex items-center gap-2 font-mono text-2xs text-muted tracking-wider">
                <MapPin size={12} className="text-gold/70" />
                {profile.location}
              </span>
              <span className="hidden sm:block w-px h-3 bg-ivory/15" />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-2xs text-muted tracking-wider hover:text-ivory transition-colors duration-200"
                aria-label="GitHub profile"
              >
                <Github size={13} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-2xs text-muted tracking-wider hover:text-ivory transition-colors duration-200"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={13} />
                LinkedIn
              </a>
              <a
                href={profile.unstop}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-2xs text-muted tracking-wider hover:text-ivory transition-colors duration-200"
                aria-label="Unstop profile"
              >
                <ExternalLink size={13} />
                Unstop
              </a>
            </motion.div>
          </div>

          {/* Right: Profile image placeholder */}
          <motion.div
            {...fadeUp(0.25)}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-[3/4]">
              {/* Outer decorative border */}
              <div className="absolute inset-0 border border-gold/20" />
              {/* Offset accent line */}
              <div className="absolute top-4 right-4 bottom-[-4px] left-[-4px] border border-ivory/[0.06]" />

              {/* Main frame */}
              <div className="absolute inset-[12px] bg-secondary flex flex-col items-center justify-center gap-4 overflow-hidden">
                {/* Grid texture */}
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(234,230,220,1) 1px, transparent 1px), linear-gradient(90deg, rgba(234,230,220,1) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                {/* SVG silhouette placeholder */}
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  fill="none"
                  className="relative z-10 opacity-20"
                  aria-hidden="true"
                >
                  <circle cx="40" cy="28" r="16" fill="#C5A46E" />
                  <ellipse cx="40" cy="68" rx="28" ry="20" fill="#C5A46E" />
                </svg>
                <span className="relative z-10 font-mono text-2xs text-gold/40 tracking-widest uppercase text-center">
                  Portrait
                  <br />
                  Coming Soon
                </span>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/50" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/50" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-gold/50" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-gold/50" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          {...fadeUp(0.6)}
          className="absolute bottom-8 left-6 md:left-20 lg:left-20 flex items-center gap-3"
          aria-hidden="true"
        >
          <div className="flex flex-col gap-[3px]">
            <div className="w-[1px] h-6 bg-gradient-to-b from-transparent to-muted/40 mx-auto" />
            <div className="w-[1px] h-3 bg-muted/20 mx-auto" />
          </div>
          <span className="font-mono text-2xs text-muted/40 tracking-widest uppercase">
            Scroll
          </span>
        </motion.div>
      </div>
    </section>
  )
}
