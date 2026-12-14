'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

interface ProjectDemoProps {
  /** Base path without extension, e.g. /projects/medinsight-ai */
  src: string
  title: string
  /** cover fills the frame (cards); contain shows the whole clip (detail page) */
  fit?: 'cover' | 'contain'
}

/**
 * Looping, muted demo clip (converted from the project's demo GIF).
 * Autoplays while on screen. If the browser blocks autoplay (e.g. phone
 * battery saver), it starts on the visitor's first tap or scroll.
 * Tapping the clip pauses / resumes it.
 */
export default function ProjectDemo({ src, title, fit = 'cover' }: ProjectDemoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    // Mobile browsers only allow autoplay when muted is set as a property.
    video.muted = true
    video.defaultMuted = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')

    let visible = false
    const tryPlay = () => {
      if (!visible || userPaused.current) return
      video.play().catch(() => {})
    }

    // Retry on the first interaction if autoplay was blocked.
    const unlock = () => tryPlay()
    const events = ['touchstart', 'pointerdown', 'scroll', 'keydown'] as const
    events.forEach((e) => window.addEventListener(e, unlock, { passive: true }))

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) tryPlay()
        else video.pause()
      },
      { threshold: 0.2 }
    )
    observer.observe(video)

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    video.addEventListener('playing', onPlay)
    video.addEventListener('pause', onPause)

    return () => {
      observer.disconnect()
      events.forEach((e) => window.removeEventListener(e, unlock))
      video.removeEventListener('playing', onPlay)
      video.removeEventListener('pause', onPause)
    }
  }, [])

  const toggle = (e: React.MouseEvent) => {
    // Cards sit inside clickable areas; keep the tap on the clip.
    e.preventDefault()
    e.stopPropagation()
    const video = ref.current
    if (!video) return
    if (video.paused) {
      userPaused.current = false
      video.play().catch(() => {})
    } else {
      userPaused.current = true
      video.pause()
    }
  }

  return (
    <div className="relative w-full h-full">
      <video
        ref={ref}
        poster={`${src}.jpg`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${title} demo`}
        className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        onClick={toggle}
      >
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${title} demo` : `Play ${title} demo`}
        className="absolute bottom-3 right-3 z-10 flex h-7 w-7 items-center justify-center bg-primary/80 text-ivory/80 backdrop-blur-sm hover:text-ivory transition-colors"
      >
        {playing ? <Pause size={12} /> : <Play size={12} />}
      </button>
    </div>
  )
}
