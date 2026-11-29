import type { Metadata } from 'next'
import type { ComponentType } from 'react'
import { Building2, GraduationCap, Zap, Pen } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { experiences, type Experience } from '@/data/experience'

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Professional experience, internships, and training programs of Sai Praveen Korubilli.',
}

const typeConfig: Record<
  Experience['type'],
  { icon: ComponentType<{ size?: number; className?: string }>; label: string }
> = {
  internship: { icon: Building2, label: 'Internship' },
  training: { icon: GraduationCap, label: 'Industrial Training' },
  founding: { icon: Zap, label: 'Founder' },
  creative: { icon: Pen, label: 'Creative Work' },
}

export default function ExperiencePage() {
  return (
    <div className="pt-[72px]">
      {/* Header */}
      <section className="border-b border-ivory/[0.07] section-padding">
        <div className="container-wide">
          <SectionLabel className="mb-10">Experience</SectionLabel>
          <h1
            className="font-serif font-normal text-ivory leading-tight mb-5"
            style={{
              fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
              letterSpacing: '-0.03em',
            }}
          >
            Where I&apos;ve worked
          </h1>
          <p className="font-sans text-base text-muted max-w-xl">
            Internships, industrial training programs, and community leadership across AI,
            machine learning, data science, and quantum computing.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-ivory/[0.07] hidden md:block" />

            <div className="space-y-0">
              {experiences.map((exp) => {
                const { icon: TypeIcon, label: typeLabel } = typeConfig[exp.type]
                return (
                  <div
                    key={exp.id}
                    className="relative md:pl-10 py-10 border-b border-ivory/[0.07] last:border-0 group"
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:block absolute left-0 top-12">
                      <div className="w-2 h-2 rounded-full border border-gold/50 bg-primary group-hover:bg-gold/20 transition-colors duration-300 -translate-x-1/2" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 md:gap-10">
                      {/* Meta */}
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <TypeIcon size={12} className="text-gold/60 flex-shrink-0" />
                          <span className="font-mono text-2xs text-muted tracking-wider">
                            {typeLabel}
                          </span>
                        </div>
                        <span className="font-mono text-2xs text-muted/50 tracking-wider leading-relaxed">
                          {exp.duration}
                          {exp.startDate && (
                            <>
                              <br />
                              {exp.startDate}
                            </>
                          )}
                          {exp.endDate && (
                            <>
                              <br />– {exp.endDate}
                            </>
                          )}
                        </span>
                        {exp.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 font-mono text-2xs text-gold/70 tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-gold/70 animate-pulse" />
                            Current
                          </span>
                        )}
                        {exp.skills && exp.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="font-mono text-2xs text-muted/50 tracking-wider border border-ivory/[0.07] px-1.5 py-0.5"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div>
                        <h2 className="font-serif text-2xl text-ivory font-normal mb-1 leading-tight">
                          {exp.role}
                        </h2>
                        <p className="font-mono text-xs text-gold/70 tracking-widest uppercase mb-4">
                          {exp.organization}
                        </p>
                        <p className="font-sans text-sm text-muted leading-relaxed mb-5">
                          {exp.description}
                        </p>
                        {exp.highlights.length > 0 && (
                          <ul className="space-y-2">
                            {exp.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex items-start gap-2.5 font-sans text-sm text-muted"
                              >
                                <span className="w-1 h-1 mt-2 bg-gold/50 rounded-full flex-shrink-0" />
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
