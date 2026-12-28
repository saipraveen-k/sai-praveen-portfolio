'use client'

import { useEffect, useRef, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}=+*^?#01'

/**
 * Cycles through `words`, decoding each one from random glyphs.
 * Screen readers get the full list once instead of the flicker.
 */
export default function ScrambleText({
  words,
  interval = 2800,
  className = '',
}: {
  words: string[]
  interval?: number
  className?: string
}) {
  const [text, setText] = useState(words[0])
  const index = useRef(0)
  const current = useRef(words[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let raf = 0

    const scrambleTo = (target: string) => {
      const from = current.current
      current.current = target
      const length = Math.max(from.length, target.length)
      const queue = Array.from({ length }, (_, i) => ({
        to: target[i] ?? '',
        start: Math.floor(Math.random() * 14),
        end: 14 + Math.floor(Math.random() * 16),
      }))
      frame = 0
      const step = () => {
        let out = ''
        let done = 0
        queue.forEach((q, i) => {
          if (frame >= q.end) {
            done++
            out += q.to
          } else if (frame >= q.start) {
            out += q.to === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          } else {
            out += from[i] ?? ''
          }
        })
        setText(out)
        if (done < queue.length) {
          frame++
          raf = requestAnimationFrame(step)
        }
      }
      step()
    }

    const timer = window.setInterval(() => {
      index.current = (index.current + 1) % words.length
      scrambleTo(words[index.current])
    }, interval)

    return () => {
      window.clearInterval(timer)
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, interval])

  return (
    <span className={className}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  )
}
