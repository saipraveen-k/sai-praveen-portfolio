import { type SkillLevel } from '@/data/skills'

interface BadgeProps {
  level: SkillLevel
  className?: string
}

const levelConfig: Record<SkillLevel, { classes: string; label: string }> = {
  Advanced: {
    classes: 'text-gold border-gold/40 bg-gold/5',
    label: 'Advanced',
  },
  Intermediate: {
    classes: 'text-ivory/70 border-ivory/20 bg-ivory/5',
    label: 'Intermediate',
  },
  Beginner: {
    classes: 'text-muted border-muted/20 bg-muted/5',
    label: 'Beginner',
  },
}

export default function Badge({ level, className = '' }: BadgeProps) {
  const config = levelConfig[level]
  return (
    <span
      className={`rounded-full font-mono text-2xs tracking-wide px-2.5 py-0.5 border ${config.classes} ${className}`}
    >
      {config.label}
    </span>
  )
}

interface CategoryBadgeProps {
  label: string
  className?: string
}

export function CategoryBadge({ label, className = '' }: CategoryBadgeProps) {
  return (
    <span
      className={`rounded-full font-mono text-2xs tracking-wide px-2.5 py-0.5 border border-gold/30 text-gold bg-gold/5 ${className}`}
    >
      {label}
    </span>
  )
}

interface StatusBadgeProps {
  status: 'completed' | 'in-progress' | 'prototype'
  className?: string
}

const statusConfig = {
  completed: { classes: 'text-ivory/60 border-ivory/15', label: 'Completed' },
  'in-progress': { classes: 'text-gold/70 border-gold/25', label: 'In Progress' },
  prototype: { classes: 'text-muted border-muted/20', label: 'Prototype' },
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <span
      className={`rounded-full font-mono text-2xs tracking-wide px-2.5 py-0.5 border ${config.classes} ${className}`}
    >
      {config.label}
    </span>
  )
}
