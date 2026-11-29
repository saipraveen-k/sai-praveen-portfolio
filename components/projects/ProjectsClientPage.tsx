'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import ProjectCard from '@/components/projects/ProjectCard'
import { projects, projectCategories, type ProjectCategory } from '@/data/projects'

export default function ProjectsClientPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All')

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory))

  return (
    <div className="pt-[72px]">
      {/* Header */}
      <section className="border-b border-ivory/[0.07] section-padding">
        <div className="container-wide">
          <SectionLabel className="mb-10">Projects</SectionLabel>
          <h1
            className="font-serif font-normal text-ivory leading-tight mb-5"
            style={{
              fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
              letterSpacing: '-0.03em',
            }}
          >
            All projects
          </h1>
          <p className="font-sans text-base text-muted max-w-xl">
            A collection of {projects.length} projects spanning AI/ML systems, full stack
            applications, data science, agentic AI, and developer tools.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-padding">
        <div className="container-wide">
          {/* Filters */}
          <div
            className="flex flex-wrap gap-2 mb-10"
            role="group"
            aria-label="Filter by category"
          >
            {(['All', ...projectCategories] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-2xs tracking-wider uppercase px-3 py-1.5 border transition-colors duration-200 ${
                  activeCategory === cat
                    ? 'bg-gold/10 border-gold/50 text-gold'
                    : 'border-ivory/[0.1] text-muted hover:border-ivory/25 hover:text-ivory'
                }`}
              >
                {cat}
                {cat !== 'All' && (
                  <span className="ml-1.5 opacity-50">
                    ({projects.filter((p) => p.categories.includes(cat as ProjectCategory)).length})
                  </span>
                )}
                {cat === 'All' && <span className="ml-1.5 opacity-50">({projects.length})</span>}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: 'easeOut' }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <p className="font-mono text-xs text-muted tracking-wider">
                  No projects in this category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
