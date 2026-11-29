'use client'

import type { ComponentType } from 'react'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Building2, GraduationCap, Zap, Users, Pen } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { experiences, type Experience } from '@/data/experience'

const typeConfig: Record<
  Experience['type'],
  { icon: ComponentType<{ size?: number; className?: string }>; label: string }
> = {
  internship: { icon: Building2, label: 'Internship' },
  training: { icon: GraduationCap, label: 'Training' },
  founding: { icon: Zap, label: 'Founding' },
  creative: { icon: Pen, label: 'Creative' },
}

// Show only the most recent/relevant on the home page
const FEATURED_IDS = [
  'future-interns-ml',
  'vyapti-quantum',
  'nextgen-builders',
  'plasmid-ai',
]
const featuredExperiences = experiences.filter((e) => FEATURED_IDS.includes(e.id))

export default function ExperienceSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="experience"
      ref={ref}
      className="relative section-padding border-t border-ivory/[0.07] bg-secondary"
    >
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <SectionLabel index="05" className="mb-4">
              Experience
            </SectionLabel>
            <h2
              className="font-serif font-normal text-ivory leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}
            >
              Where I&apos;ve worked
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 font-mono text-2xs text-gold tracking-widest uppercase hover:gap-3 transition-all duration-200 self-start md:self-auto"
          >
            Full history
            <ArrowRight size={12} />
          </Link>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical rule */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-ivory/[0.07] hidden md:block" />

          <div className="space-y-0">
            {featuredExperiences.map((exp, i) => {
              const TypeIcon = typeConfig[exp.type].icon
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.55,
                    delay: 0.1 + i * 0.08,
                    ease: 'easeOut',
                  }}
                  className="relative md:pl-10 py-8 border-b border-ivory/[0.07] last:border-0 group"
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-0 top-9 w-px items-center">
                    <div className="w-2 h-2 rounded-full border border-gold/50 bg-primary group-hover:bg-gold/20 transition-colors duration-300 -translate-x-1/2" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8">
                    {/* Left: meta */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <TypeIcon size={12} className="text-gold/60 flex-shrink-0" />
                        <span className="font-mono text-2xs text-muted tracking-wider">
                          {typeConfig[exp.type].label}
                        </span>
                      </div>
                      <span className="font-mono text-2xs text-muted/50 tracking-wider leading-relaxed">
                        {exp.duration}
                        {exp.endDate && (
                          <>
                            <br />
                            until {exp.endDate}
                          </>
                        )}
                      </span>
                      {exp.isCurrent && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-2xs text-gold/70 tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold/70 animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>

                    {/* Right: content */}
                    <div>
                      <h3 className="font-serif text-lg text-ivory font-normal mb-1">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs text-gold/70 tracking-wider mb-3">
                        {exp.organization}
                      </p>
                      <p className="font-sans text-sm text-muted leading-relaxed mb-4">
                        {exp.description}
                      </p>
                      {exp.highlights.length > 0 && (
                        <ul className="space-y-1.5">
                          {exp.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 font-sans text-sm text-muted"
                            >
                              <span className="w-1 h-1 mt-2 bg-gold/50 rounded-full flex-shrink-0" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
