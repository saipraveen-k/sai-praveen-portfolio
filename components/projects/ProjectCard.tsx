import Link from 'next/link'
import { Github, ArrowUpRight, Lock } from 'lucide-react'
import { type Project } from '@/data/projects'
import { CategoryBadge, StatusBadge } from '@/components/ui/Badge'
import ProjectDemo from '@/components/projects/ProjectDemo'

interface ProjectCardProps {
  project: Project
  index?: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  // Solid backing so badges stay legible over light or busy demo clips
  const chip = project.demo ? 'bg-primary/90 backdrop-blur-sm' : ''

  return (
    <article className="group relative flex flex-col border border-ivory/[0.07] bg-secondary hover:border-ivory/[0.14] transition-colors duration-300">
      {/* Image area */}
      <div className="relative h-[200px] md:h-[220px] overflow-hidden bg-primary flex items-center justify-center border-b border-ivory/[0.07]">
        {project.demo ? (
          <>
            {/* Demo clip */}
            <div className="absolute inset-0 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
              <ProjectDemo src={project.demo} title={project.title} />
            </div>
          </>
        ) : (
          <>
            {/* Grid texture */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(234,230,220,1) 1px, transparent 1px), linear-gradient(90deg, rgba(234,230,220,1) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
            {/* Title display (large) */}
            <span
              className="relative font-serif text-ivory/[0.07] font-normal leading-none text-center px-4 select-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}
              aria-hidden="true"
            >
              {project.title}
            </span>
          </>
        )}
        {/* Project number */}
        <span
          className={`absolute top-4 left-4 font-mono text-2xs tracking-widest ${project.demo ? 'px-1.5 py-0.5 text-muted bg-primary/90 backdrop-blur-sm' : 'text-muted/40'}`}
          aria-hidden="true"
        >
          {project.id}
        </span>
        {/* Category badge */}
        <div className={`absolute top-4 right-4 ${chip}`}>
          <CategoryBadge label={project.primaryCategory} />
        </div>
        {/* Status badge */}
        <div className={`absolute bottom-4 left-4 ${chip}`}>
          <StatusBadge status={project.status} />
        </div>
        {/* Private indicator */}
        {project.isPrivate && (
          <div className={`absolute bottom-4 right-4 flex items-center gap-1.5 font-mono text-2xs text-muted/50 tracking-wider ${chip}`}>
            <Lock size={10} />
            Private
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 md:p-6">
        {/* Title + subtitle */}
        <div className="mb-3">
          <h3 className="font-serif text-xl text-ivory font-normal leading-tight mb-1">
            {project.title}
          </h3>
          <p className="font-mono text-2xs text-gold/70 tracking-wider">
            {project.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="font-sans text-sm text-muted leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="font-mono text-2xs text-muted/60 tracking-wider px-2 py-0.5 border border-ivory/[0.07]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="font-mono text-2xs text-muted/40 tracking-wider px-2 py-0.5">
              +{project.technologies.length - 5} more
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-ivory/[0.07]">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 font-mono text-2xs text-gold tracking-widest uppercase hover:gap-3 transition-all duration-200"
            aria-label={`View details for ${project.title}`}
          >
            View Details
            <ArrowUpRight size={12} />
          </Link>

          {project.githubUrl && !project.isPrivate && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-ivory transition-colors duration-200"
              aria-label={`${project.title} on GitHub`}
            >
              <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
