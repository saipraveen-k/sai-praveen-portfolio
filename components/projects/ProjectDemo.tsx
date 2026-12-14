'use client'

import { useEffect, useRef, useState } from 'react'

interface ProjectDemoProps {
  /** Base path without extension, e.g. /projects/medinsight-ai */
  src: string
  title: string
  /** cover fills the frame (cards); contain shows the whole clip (detail page) */
  fit?: 'cover' | 'contain'
}

/**
 * Looping, muted demo clip (converted from the project's demo GIF).
 * Plays only while on screen and shows the still poster when the
 * visitor prefers reduced motion.
 */
export default function ProjectDemo({ src, title, fit = 'cover' }: ProjectDemoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!video || reducedMotion) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${src}.jpg`}
        alt={`${title} demo`}
        loading="lazy"
        className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
      />
    )
  }

  return (
    <video
      ref={ref}
      poster={`${src}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${title} demo`}
      className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
    >
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  )
}
