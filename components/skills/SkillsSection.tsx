'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Badge from '@/components/ui/Badge'
import { skillCategories } from '@/data/skills'
import { type SkillLevel } from '@/data/skills'

const levelOrder: SkillLevel[] = ['Advanced', 'Intermediate', 'Beginner']

export default function SkillsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="skills"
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
            <SectionLabel index="04" className="mb-4">
              Technical Skills
            </SectionLabel>
            <h2
              className="font-serif font-normal text-ivory leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}
            >
              Tools of the craft
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {levelOrder.map((level) => (
              <div key={level} className="flex items-center gap-1.5">
                <Badge level={level} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.55,
                delay: 0.1 + catIdx * 0.07,
                ease: 'easeOut',
              }}
              className="border border-ivory/[0.07] p-5 md:p-6"
            >
              {/* Category heading */}
              <h3 className="font-mono text-xs text-gold tracking-widest uppercase mb-5 pb-4 border-b border-ivory/[0.07]">
                {category.title}
              </h3>

              {/* Skills by level */}
              <div className="space-y-5">
                {levelOrder.map((level) => {
                  const skills = category.skills.filter((s) => s.level === level)
                  if (skills.length === 0) return null
                  return (
                    <div key={level}>
                      <div className="flex items-center gap-2 mb-2.5">
                        <Badge level={level} />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="font-sans text-sm text-ivory/80 hover:text-ivory transition-colors duration-200 cursor-default"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 font-mono text-2xs text-muted/40 tracking-wider"
        >
          Proficiency levels are self-reported based on practical project experience.
        </motion.p>
      </div>
    </section>
  )
}
