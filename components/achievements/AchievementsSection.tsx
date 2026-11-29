'use client'

import type { ComponentType } from 'react'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Trophy, Award, Star, Presentation } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { achievements, type AchievementType } from '@/data/achievements'

const typeConfig: Record<
  AchievementType,
  { icon: ComponentType<{ size?: number; className?: string }>; color: string }
> = {
  hackathon: { icon: Trophy, color: 'text-gold' },
  competition: { icon: Award, color: 'text-gold' },
  certification: { icon: Star, color: 'text-muted' },
  showcase: { icon: Presentation, color: 'text-muted' },
}

// Featured on home page: hackathons and competitions
const featured = achievements.filter(
  (a) => a.type === 'hackathon' || a.type === 'competition',
)

export default function AchievementsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative section-padding border-t border-ivory/[0.07]"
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
            <SectionLabel index="06" className="mb-4">
              Recognition
            </SectionLabel>
            <h2
              className="font-serif font-normal text-ivory leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}
            >
              Awards &amp; achievements
            </h2>
          </div>
          <Link
            href="/achievements"
            className="inline-flex items-center gap-2 font-mono text-2xs text-gold tracking-widest uppercase hover:gap-3 transition-all duration-200 self-start md:self-auto"
          >
            All achievements
            <ArrowRight size={12} />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((achievement, i) => {
            const { icon: Icon, color } = typeConfig[achievement.type]
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.1 + i * 0.07,
                  ease: 'easeOut',
                }}
                className="border border-ivory/[0.07] p-5 md:p-6 hover:border-ivory/[0.14] transition-colors duration-300 group"
              >
                {/* Icon + rank */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-9 h-9 border border-ivory/[0.07] flex items-center justify-center group-hover:border-gold/20 transition-colors duration-300">
                    <Icon size={16} className={color} />
                  </div>
                  <span className="font-mono text-2xs text-muted/40 tracking-wider">
                    {achievement.year}
                  </span>
                </div>

                {/* Rank */}
                <p className="font-mono text-xs text-gold tracking-widest uppercase mb-2">
                  {achievement.rank}
                </p>

                {/* Event name */}
                <h3 className="font-serif text-lg text-ivory font-normal leading-tight mb-2">
                  {achievement.event}
                </h3>

                {/* Organizer */}
                {achievement.organizer && (
                  <p className="font-mono text-2xs text-muted/60 tracking-wider mb-3">
                    {achievement.organizer}
                  </p>
                )}

                {/* Description */}
                <p className="font-sans text-sm text-muted leading-relaxed">
                  {achievement.description}
                </p>

                {/* Note */}
                {achievement.note && (
                  <p className="mt-3 font-mono text-2xs text-muted/50 tracking-wider border-t border-ivory/[0.07] pt-3">
                    {achievement.note}
                  </p>
                )}

                {/* Project name */}
                {achievement.projectName && (
                  <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-2xs text-muted/60 tracking-wider">
                    <span className="w-1 h-1 bg-muted/40 rounded-full" />
                    Project: {achievement.projectName}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
