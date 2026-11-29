import type { Metadata } from 'next'
import type { ComponentType } from 'react'
import { Trophy, Award, Star, Presentation, ExternalLink } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { achievements, type AchievementType } from '@/data/achievements'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: 'Achievements',
  description:
    'Hackathon wins, competition placements, and recognition earned by Sai Praveen Korubilli.',
}

const typeConfig: Record<
  AchievementType,
  { icon: ComponentType<{ size?: number; className?: string }>; label: string }
> = {
  hackathon: { icon: Trophy, label: 'Hackathon' },
  competition: { icon: Award, label: 'Competition' },
  certification: { icon: Star, label: 'Certification' },
  showcase: { icon: Presentation, label: 'Showcase' },
}

export default function AchievementsPage() {
  const hackathons = achievements.filter(
    (a) => a.type === 'hackathon' || a.type === 'competition',
  )
  const others = achievements.filter(
    (a) => a.type !== 'hackathon' && a.type !== 'competition',
  )

  return (
    <div className="pt-[72px]">
      {/* Header */}
      <section className="border-b border-ivory/[0.07] section-padding">
        <div className="container-wide">
          <SectionLabel className="mb-10">Recognition</SectionLabel>
          <h1
            className="font-serif font-normal text-ivory leading-tight mb-5"
            style={{
              fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
              letterSpacing: '-0.03em',
            }}
          >
            Awards &amp; achievements
          </h1>
          <p className="font-sans text-base text-muted max-w-xl">
            Hackathon placements, competition wins, training completions, and project
            showcases.
          </p>
          <a
            href={profile.unstop}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-2xs text-gold tracking-widest uppercase mt-6 hover:gap-3 transition-all duration-200"
          >
            View full profile on Unstop
            <ExternalLink size={12} />
          </a>
        </div>
      </section>

      {/* Competitions + Hackathons */}
      <section className="section-padding border-b border-ivory/[0.07]">
        <div className="container-wide">
          <h2
            className="font-serif font-normal text-ivory leading-tight mb-10"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', letterSpacing: '-0.02em' }}
          >
            Competitions &amp; hackathons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hackathons.map((achievement) => {
              const { icon: Icon, label } = typeConfig[achievement.type]
              return (
                <div
                  key={achievement.id}
                  className="border border-ivory/[0.07] p-5 md:p-6 hover:border-ivory/[0.14] transition-colors duration-300"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-9 h-9 border border-gold/20 flex items-center justify-center">
                      <Icon size={16} className="text-gold" />
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-2xs text-muted/40 tracking-wider block">
                        {achievement.year}
                      </span>
                      <span className="font-mono text-2xs text-muted/40 tracking-wider block">
                        {label}
                      </span>
                    </div>
                  </div>

                  {/* Rank */}
                  <p className="font-mono text-xs text-gold tracking-widest uppercase mb-2">
                    {achievement.rank}
                  </p>

                  {/* Event */}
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
                  <p className="font-sans text-sm text-muted leading-relaxed mb-4">
                    {achievement.description}
                  </p>

                  {/* Project name */}
                  {achievement.projectName && (
                    <div className="flex items-center gap-1.5 font-mono text-2xs text-muted/60 tracking-wider mb-3">
                      <span className="w-1 h-1 bg-muted/40 rounded-full" />
                      Project: {achievement.projectName}
                    </div>
                  )}

                  {/* Note */}
                  {achievement.note && (
                    <p className="font-mono text-2xs text-muted/50 tracking-wider border-t border-ivory/[0.07] pt-3 mt-3">
                      {achievement.note}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Other achievements */}
      {others.length > 0 && (
        <section className="section-padding">
          <div className="container-wide">
            <h2
              className="font-serif font-normal text-ivory leading-tight mb-10"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', letterSpacing: '-0.02em' }}
            >
              Training &amp; showcases
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {others.map((achievement) => {
                const { icon: Icon, label } = typeConfig[achievement.type]
                return (
                  <div
                    key={achievement.id}
                    className="border border-ivory/[0.07] p-5 flex items-start gap-4 hover:border-ivory/[0.14] transition-colors duration-300"
                  >
                    <div className="w-9 h-9 border border-ivory/[0.07] flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-muted" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <h3 className="font-serif text-base text-ivory font-normal leading-tight">
                          {achievement.event}
                        </h3>
                        <span className="font-mono text-2xs text-muted/40 tracking-wider flex-shrink-0">
                          {achievement.year}
                        </span>
                      </div>
                      <p className="font-mono text-2xs text-gold/70 tracking-widest uppercase mb-2">
                        {achievement.rank}
                      </p>
                      <p className="font-sans text-sm text-muted leading-relaxed">
                        {achievement.description}
                      </p>
                      {achievement.projectName && (
                        <div className="mt-2 flex items-center gap-1.5 font-mono text-2xs text-muted/50 tracking-wider">
                          <span className="w-1 h-1 bg-muted/40 rounded-full" />
                          {achievement.projectName}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
