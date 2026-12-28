'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, MapPin, ArrowRight, ExternalLink, FileText } from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { achievements } from '@/data/achievements'
import { experiences } from '@/data/experience'
import NeuralField from '@/components/fx/NeuralField'
import Magnetic from '@/components/fx/Magnetic'
import CountUp from '@/components/fx/CountUp'
import ScrambleText from '@/components/fx/ScrambleText'

const EASE = [0.16, 1, 0.3, 1] as const

const headline: { text: string; accent?: boolean }[][] = [
  [{ text: 'Building' }, { text: 'intelligent', accent: true }],
  [{ text: 'systems.' }, { text: 'Creating' }],
  [{ text: 'digital' }, { text: 'experiences.' }],
]

// From the resume headline
const roles = ['AI/ML Engineer', 'Full Stack Developer', 'Agentic AI builder', 'LLM systems', 'Hackathon team lead']

const stats = [
  { value: projects.length, suffix: '+', label: 'Projects built' },
  { value: achievements.length, suffix: '', label: 'Awards and wins' },
  { value: experiences.length, suffix: '', label: 'Roles and internships' },
]

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  let wordIndex = 0

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] flex items-center pt-[72px] overflow-hidden"
      aria-label="Introduction"
    >
      {/* Live network field */}
      <motion.div className="absolute inset-0" style={{ opacity: fieldOpacity }}>
        <NeuralField />
      </motion.div>

      {/* Colour wash behind the portrait */}
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/4 h-[640px] w-[640px] rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(118,99,240,0.55), rgba(79,216,242,0.15) 45%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary to-transparent pointer-events-none"
      />

      <div className="container-wide relative z-10 py-16 md:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-12 lg:gap-14 items-center">
          {/* Copy */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-ivory/10 bg-secondary/70 backdrop-blur-md px-3.5 py-1.5 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              <ScrambleText words={roles} className="font-mono text-xs text-ivory/85 min-w-[11.5rem]" />
            </motion.div>

            <h1
              className="hero-title font-sans font-semibold text-ivory leading-[1.02] mb-7"
              style={{ letterSpacing: '-0.045em' }}
            >
              {headline.map((line, li) => (
                <span key={li} className="block whitespace-nowrap">
                  {li > 0 && ' '}
                  {line.map((word) => {
                    const i = wordIndex++
                    return (
                      <span key={word.text} className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.22em]">
                        <motion.span
                          className={`inline-block ${word.accent ? 'text-gradient' : ''}`}
                          initial={{ y: '110%', opacity: 0, filter: 'blur(8px)' }}
                          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                          transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.08 }}
                        >
                          {word.text}
                        </motion.span>
                        {' '}
                      </span>
                    )
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
              className="font-sans text-base md:text-lg text-muted leading-relaxed max-w-[34rem] mb-10"
            >
              Hi, I&apos;m {profile.name}. {profile.heroParagraph}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.82 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Magnetic>
                <Link
                  href="/projects"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-ivory px-6 py-3.5 font-sans text-sm font-medium text-primary transition-shadow duration-300 hover:shadow-[0_0_40px_-6px_rgba(156,140,255,0.8)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">See my projects</span>
                  <ArrowRight size={15} className="relative transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ivory/15 bg-secondary/60 backdrop-blur-md px-6 py-3.5 font-sans text-sm text-ivory transition-colors duration-300 hover:border-gold/60"
                >
                  Get in touch
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full px-4 py-3.5 font-sans text-sm text-ivory/85 transition-colors duration-300 hover:text-ivory"
                >
                  <FileText size={15} className="text-signal transition-transform duration-300 group-hover:-translate-y-0.5" />
                  <span className="relative">
                    View resume
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold to-signal transition-transform duration-300 group-hover:scale-x-100" />
                  </span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Stats */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-3 gap-4 max-w-md mb-10"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-sans font-semibold text-3xl md:text-4xl text-ivory tracking-tight">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                  <p aria-hidden="true" className="font-sans text-xs text-muted mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.dl>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <span className="flex items-center gap-2 font-sans text-xs text-muted">
                <MapPin size={13} className="text-signal" />
                {profile.location}
              </span>
              {[
                { href: profile.github, label: 'GitHub', Icon: Github },
                { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
                { href: profile.unstop, label: 'Unstop', Icon: ExternalLink },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 font-sans text-xs text-muted hover:text-ivory transition-colors duration-200"
                  aria-label={`${label} profile`}
                >
                  <Icon size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                  {label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            style={{ y: photoY }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, clipPath: 'inset(100% 0% 0% 0% round 28px)' }}
              animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
              className="relative w-[220px] sm:w-[280px] lg:w-full lg:max-w-[400px] aspect-[4/5]"
            >
              {/* Rotating ring of light around the frame */}
              <div className="absolute -inset-[2px] rounded-[30px] overflow-hidden" aria-hidden="true">
                <div
                  className="absolute left-1/2 top-1/2 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow"
                  style={{
                    background:
                      'conic-gradient(from 0deg, transparent 0deg, #9C8CFF 60deg, #4FD8F2 120deg, transparent 180deg, transparent 360deg)',
                  }}
                />
              </div>
              <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-secondary">
                <Image
                  src="/images/profile.jpg"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 400px, 280px"
                  className="object-cover object-[50%_25%]"
                />
                {/* Scan line that sweeps once as the photo reveals */}
                {!reduce && (
                  <motion.div
                    aria-hidden="true"
                    className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-signal/25 to-transparent"
                    initial={{ top: '-20%' }}
                    animate={{ top: '110%' }}
                    transition={{ duration: 1.6, ease: 'easeInOut', delay: 1.1 }}
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between rounded-xl sm:rounded-2xl border border-ivory/10 bg-primary/60 backdrop-blur-md px-3 py-2 sm:px-4 sm:py-3">
                  <div>
                    <p className="font-sans text-sm font-medium text-ivory">{profile.shortName}</p>
                    <p className="hidden sm:block font-sans text-xs text-muted">B.Tech AI &amp; ML, Aditya University</p>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_12px_2px_rgba(79,216,242,0.8)]" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <div className="h-9 w-5 rounded-full border border-ivory/20 flex justify-center pt-1.5">
          <motion.div
            className="h-1.5 w-1 rounded-full bg-ivory/60"
            animate={reduce ? {} : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
