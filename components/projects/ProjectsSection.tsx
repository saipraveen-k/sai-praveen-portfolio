'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import ProjectCard from '@/components/projects/ProjectCard'
import { projects, projectCategories, type ProjectCategory } from '@/data/projects'

const SHOW_COUNT = 6

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All')
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered =
    activeCategory === 'All'
      ? projects.slice(0, SHOW_COUNT)
      : projects.filter((p) => p.categories.includes(activeCategory)).slice(0, SHOW_COUNT)

  return (
    <section
      id="projects"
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
            <SectionLabel index="03" className="mb-4">
              Selected Work
            </SectionLabel>
            <h2
              className="font-serif font-semibold text-ivory leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}
            >
              Projects &amp; builds
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-2xs text-gold tracking-wide hover:gap-3 transition-all duration-200 self-start md:self-auto"
          >
            All projects ({projects.length})
            <ArrowRight size={12} />
          </Link>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-wrap gap-2 mb-10"
          role="group"
          aria-label="Filter projects by category"
        >
          {(['All', ...projectCategories] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`relative rounded-full font-sans text-xs px-4 py-2 border transition-colors duration-200 ${
                activeCategory === cat
                  ? 'border-transparent text-primary'
                  : 'border-ivory/[0.1] text-muted hover:border-ivory/25 hover:text-ivory'
              }`}
            >
              {activeCategory === cat && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-light to-signal"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.2 + i * 0.08,
                ease: 'easeOut',
              }}
            >
              <ProjectCard project={project} index={i} />
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-16 text-center">
              <p className="font-mono text-2xs text-muted tracking-wider">
                No projects in this category yet.
              </p>
            </div>
          )}
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 pt-6 border-t border-ivory/[0.07] flex items-center justify-between"
        >
          <span className="font-mono text-2xs text-muted/50 tracking-wider">
            Showing {filtered.length} of {projects.length} total projects
          </span>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-2xs text-gold tracking-wide hover:gap-3 transition-all duration-200"
          >
            View all
            <ArrowRight size={12} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
