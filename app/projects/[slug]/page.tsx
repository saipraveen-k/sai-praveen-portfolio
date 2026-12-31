import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Github, Globe, ArrowLeft, ArrowUpRight, Lock, AlertTriangle } from 'lucide-react'
import { projects, getProjectBySlug } from '@/data/projects'
import { CategoryBadge, StatusBadge } from '@/components/ui/Badge'
import SectionLabel from '@/components/ui/SectionLabel'
import ProjectDemo from '@/components/projects/ProjectDemo'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: 'Project Not Found' }
  return {
    title: project.title,
    description: project.description,
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  return (
    <div className="pt-[72px]">
      {/* Back link */}
      <div className="border-b border-ivory/[0.07] py-4">
        <div className="container-wide">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-2xs text-muted tracking-wide hover:text-ivory transition-colors duration-200"
          >
            <ArrowLeft size={12} />
            All Projects
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="section-padding border-b border-ivory/[0.07]">
        <div className="container-wide">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <CategoryBadge label={project.primaryCategory} />
            <StatusBadge status={project.status} />
            {project.isPrivate && (
              <span className="inline-flex items-center gap-1.5 font-mono text-2xs text-muted tracking-wider border border-muted/20 px-2 py-0.5">
                <Lock size={10} />
                Private Repository
              </span>
            )}
            <span className="font-mono text-2xs text-muted/50 tracking-wider ml-auto">
              {project.year}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-10 items-start">
            <div>
              <span className="font-mono text-2xs text-muted/40 tracking-widest mb-3 block">
                {project.id}
              </span>
              <h1
                className="font-serif font-semibold text-ivory leading-tight mb-4"
                style={{
                  fontSize: 'clamp(2.2rem, 5vw, 4rem)',
                  letterSpacing: '-0.03em',
                }}
              >
                {project.title}
              </h1>
              <p className="font-mono text-xs text-gold tracking-wide mb-5">
                {project.subtitle}
              </p>
              <p className="font-sans text-base md:text-lg text-muted leading-relaxed max-w-2xl">
                {project.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-5 py-3.5 border border-ivory bg-ivory text-primary font-mono text-xs tracking-wide hover:bg-gold hover:border-gold transition-colors duration-200"
                >
                  <span className="flex items-center gap-2">
                    <Globe size={14} />
                    Open the live site
                  </span>
                  <ArrowUpRight size={12} />
                </a>
              )}
              {project.githubUrl && !project.isPrivate && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-5 py-3.5 border border-ivory/[0.12] text-ivory font-mono text-xs tracking-wide hover:border-ivory/30 transition-colors duration-200"
                >
                  <span className="flex items-center gap-2">
                    <Github size={14} />
                    View on GitHub
                  </span>
                  <ArrowUpRight size={12} />
                </a>
              )}
              {project.isPrivate && (
                <div className="flex items-start gap-3 border border-ivory/[0.07] p-4">
                  <Lock size={14} className="text-muted/50 mt-0.5 flex-shrink-0" />
                  <p className="font-mono text-2xs text-muted tracking-wider leading-relaxed">
                    This is a private repository. Source code is not publicly available.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Demo */}
      {project.demo && (
        <section className="border-b border-ivory/[0.07] py-10 md:py-14">
          <div className="container-wide">
            <div className="relative aspect-[16/10] w-full max-w-5xl mx-auto overflow-hidden border border-ivory/[0.07] bg-primary">
              <ProjectDemo src={project.demo} title={project.title} fit="contain" />
            </div>
          </div>
        </section>
      )}

      {/* Details */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-14">
            {/* Left: Long description + features */}
            <div className="space-y-10">
              <div>
                <h2 className="font-serif text-xl text-ivory font-semibold tracking-tight mb-5">
                  About this project
                </h2>
                <p className="font-sans text-base text-muted leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              {/* Features */}
              {project.features.length > 0 && (
                <div>
                  <h2 className="font-serif text-xl text-ivory font-semibold tracking-tight mb-5">
                    Key features
                  </h2>
                  <ul className="space-y-3">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 font-sans text-sm text-muted">
                        <span className="w-1.5 h-1.5 mt-2 bg-gold/50 rounded-full flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Disclaimer */}
              {project.disclaimer && (
                <div className="flex items-start gap-3 border border-gold/15 bg-gold/[0.03] p-5">
                  <AlertTriangle size={15} className="text-gold/60 mt-0.5 flex-shrink-0" />
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    {project.disclaimer}
                  </p>
                </div>
              )}
            </div>

            {/* Right: Tech stack + categories */}
            <div className="space-y-8">
              {/* Technologies */}
              <div className="border border-ivory/[0.07] p-5">
                <h3 className="font-mono text-xs text-gold tracking-wide mb-5 pb-4 border-b border-ivory/[0.07]">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-2xs text-muted tracking-wider px-2.5 py-1 border border-ivory/[0.07]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="border border-ivory/[0.07] p-5">
                <h3 className="font-mono text-xs text-gold tracking-wide mb-5 pb-4 border-b border-ivory/[0.07]">
                  Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.categories.map((cat) => (
                    <CategoryBadge key={cat} label={cat} />
                  ))}
                </div>
              </div>

              {/* Back link */}
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-mono text-2xs text-muted tracking-wide hover:text-ivory transition-colors duration-200"
              >
                <ArrowLeft size={12} />
                All Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
