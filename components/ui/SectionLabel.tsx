import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
  index?: string
  className?: string
}

export default function SectionLabel({ children, index, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {index && (
        <span className="font-mono text-2xs text-muted/50 tracking-wider">{index}</span>
      )}
      <span className="label-text">{children}</span>
    </div>
  )
}
