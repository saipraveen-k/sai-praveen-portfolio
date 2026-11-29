'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, BookOpen, Atom } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { primaryDegree, minorPrograms } from '@/data/education'

export default function EducationSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="education"
      ref={ref}
      className="relative section-padding border-t border-ivory/[0.07] bg-secondary"
    >
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <SectionLabel index="07" className="mb-4">
            Education
          </SectionLabel>
          <h2
            className="font-serif font-normal text-ivory leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}
          >
            Academic background
          </h2>
        </motion.div>

        {/* Main degree card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="border border-ivory/[0.07] p-7 md:p-10 mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-start">
            <div>
              {/* Institution */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 border border-gold/30 flex items-center justify-center">
                  <GraduationCap size={16} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-ivory font-normal">
                    {primaryDegree.institution}
                  </h3>
                  <p className="font-mono text-2xs text-muted tracking-wider">
                    {primaryDegree.location}
                  </p>
                </div>
              </div>

              {/* Degree details */}
              <p className="font-mono text-xs text-gold tracking-widest uppercase mb-2">
                {primaryDegree.degree} · {primaryDegree.field}
              </p>
              <p className="font-sans text-base text-muted leading-relaxed mb-6">
                Currently in {primaryDegree.currentYear} of a four-year program specializing
                in Artificial Intelligence and Machine Learning, with additional minor programs
                in Cognitive Analysis and Quantum Computing.
              </p>

              {/* Highlights */}
              <ul className="space-y-2">
                {primaryDegree.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 font-sans text-sm text-muted">
                    <span className="w-1 h-1 mt-2 bg-gold/50 rounded-full flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats */}
            <div className="flex md:flex-col gap-6 md:gap-8 md:text-right">
              <div>
                <p className="font-mono text-2xs text-muted/50 tracking-wider uppercase mb-1">
                  Duration
                </p>
                <p className="font-serif text-lg text-ivory">{primaryDegree.duration}</p>
              </div>
              <div>
                <p className="font-mono text-2xs text-muted/50 tracking-wider uppercase mb-1">
                  Current Year
                </p>
                <p className="font-serif text-lg text-ivory">{primaryDegree.currentYear}</p>
              </div>
              {primaryDegree.cgpa && (
                <div>
                  <p className="font-mono text-2xs text-muted/50 tracking-wider uppercase mb-1">
                    CGPA
                  </p>
                  <p className="font-serif text-lg text-ivory">{primaryDegree.cgpa}</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Minor programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {minorPrograms.map((minor, i) => {
            const Icon = minor.id === 'quantum-computing' ? Atom : BookOpen
            return (
              <motion.div
                key={minor.id}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.25 + i * 0.08,
                  ease: 'easeOut',
                }}
                className="border border-ivory/[0.07] p-5 md:p-6 flex items-start gap-4"
              >
                <div className="w-8 h-8 border border-ivory/[0.07] flex items-center justify-center flex-shrink-0">
                  <Icon size={14} className="text-gold/60" />
                </div>
                <div>
                  <p className="font-mono text-2xs text-gold tracking-widest uppercase mb-1">
                    Additional Program
                  </p>
                  <h4 className="font-serif text-base text-ivory font-normal">
                    {minor.title}
                  </h4>
                  <p className="font-mono text-2xs text-muted/60 tracking-wider mt-1">
                    {minor.institution} · In Progress
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
