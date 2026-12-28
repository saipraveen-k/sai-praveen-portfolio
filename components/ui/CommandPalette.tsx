'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Search,
  Home,
  User,
  FolderGit2,
  Wrench,
  Briefcase,
  Trophy,
  GraduationCap,
  Mail,
  FileText,
  Github,
  Linkedin,
  Copy,
  Check,
  TerminalSquare,
  Activity,
  CornerDownLeft,
} from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

type Item = {
  id: string
  group: 'Go to' | 'Projects' | 'Actions' | 'Links'
  label: string
  hint?: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  run: () => void
}

/** Opens the palette from anywhere (e.g. the header button). */
export const openCommandPalette = () => window.dispatchEvent(new Event('open-command-palette'))

export default function CommandPalette() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setActive(0)
    lastFocus.current?.focus?.()
  }, [])

  const goTo = useCallback(
    (hash: string) => {
      close()
      if (window.location.pathname === '/') {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
        history.replaceState(null, '', `#${hash}`)
      } else {
        router.push(`/#${hash}`)
      }
    },
    [close, router]
  )

  const openUrl = useCallback(
    (url: string) => {
      close()
      window.open(url, '_blank', 'noopener,noreferrer')
    },
    [close]
  )

  const items: Item[] = useMemo(
    () => [
      { id: 'hero', group: 'Go to', label: 'Home', icon: Home, run: () => goTo('hero') },
      { id: 'about', group: 'Go to', label: 'About', icon: User, run: () => goTo('about') },
      { id: 'projects', group: 'Go to', label: 'Projects', icon: FolderGit2, run: () => goTo('projects') },
      { id: 'skills', group: 'Go to', label: 'Skills', icon: Wrench, run: () => goTo('skills') },
      { id: 'terminal', group: 'Go to', label: 'Terminal', hint: 'Explore with commands', icon: TerminalSquare, run: () => goTo('terminal') },
      { id: 'experience', group: 'Go to', label: 'Experience', icon: Briefcase, run: () => goTo('experience') },
      { id: 'achievements', group: 'Go to', label: 'Achievements', icon: Trophy, run: () => goTo('achievements') },
      { id: 'github', group: 'Go to', label: 'GitHub activity', icon: Activity, run: () => goTo('github') },
      { id: 'education', group: 'Go to', label: 'Education', icon: GraduationCap, run: () => goTo('education') },
      { id: 'contact', group: 'Go to', label: 'Contact', icon: Mail, run: () => goTo('contact') },
      ...projects.map<Item>((p) => ({
        id: `project-${p.slug}`,
        group: 'Projects',
        label: p.title,
        hint: p.subtitle,
        icon: FolderGit2,
        run: () => {
          close()
          router.push(`/projects/${p.slug}`)
        },
      })),
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(profile.email).then(
            () => {
              setCopied(true)
              setTimeout(() => {
                setCopied(false)
                close()
              }, 900)
            },
            () => close()
          )
        },
      },
      { id: 'resume', group: 'Actions', label: 'Open resume', hint: 'PDF', icon: FileText, run: () => openUrl(profile.resume) },
      { id: 'github-link', group: 'Links', label: 'GitHub', hint: 'saipraveen-k', icon: Github, run: () => openUrl(profile.github) },
      { id: 'linkedin', group: 'Links', label: 'LinkedIn', icon: Linkedin, run: () => openUrl(profile.linkedin) },
    ],
    [goTo, openUrl, close, router]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    // every typed word must appear in the label, hint or group
    const words = q.split(/\s+/)
    return items.filter((i) => {
      const hay = `${i.label} ${i.hint ?? ''} ${i.group}`.toLowerCase()
      return words.every((w) => hay.includes(w))
    })
  }, [items, query])

  // keyboard shortcut: ⌘K / Ctrl+K, and "/" when not typing
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? '')
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        lastFocus.current = document.activeElement as HTMLElement
        setOpen((o) => !o)
      } else if (e.key === '/' && !typing && !open) {
        e.preventDefault()
        lastFocus.current = document.activeElement as HTMLElement
        setOpen(true)
      }
    }
    const onOpen = () => {
      lastFocus.current = document.activeElement as HTMLElement
      setOpen(true)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-command-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-command-palette', onOpen)
    }
  }, [open])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 20)
  }, [open])

  useEffect(() => setActive(0), [query])

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[active]?.run()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'Tab') {
      e.preventDefault() // keep focus inside the dialog
    }
  }

  let lastGroup = ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-primary/70 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-ivory/10 bg-secondary/95 shadow-[0_30px_80px_-20px_rgba(118,99,240,0.55)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-ivory/[0.08] px-4">
              <Search size={16} className="text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Search sections, projects, actions…"
                className="h-14 w-full bg-transparent font-sans text-[0.95rem] text-ivory placeholder:text-muted/70 outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-list"
                aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
              />
              <kbd className="rounded-md border border-ivory/10 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted">Esc</kbd>
            </div>

            <ul ref={listRef} id="command-list" role="listbox" className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center font-sans text-sm text-muted">
                  Nothing matches &ldquo;{query}&rdquo;. Try a project name or &ldquo;resume&rdquo;.
                </li>
              )}
              {filtered.map((item, i) => {
                const showGroup = item.group !== lastGroup
                lastGroup = item.group
                const Icon = item.id === 'copy-email' && copied ? Check : item.icon
                return (
                  <li key={item.id} role="presentation">
                    {showGroup && (
                      <p className="px-3 pb-1.5 pt-3 font-sans text-[0.7rem] font-medium text-muted/80">{item.group}</p>
                    )}
                    <div
                      id={`cmd-${item.id}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => item.run()}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                        i === active ? 'bg-ivory/[0.07] text-ivory' : 'text-ivory/80'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          i === active ? 'border-gold/50 text-signal' : 'border-ivory/[0.08] text-muted'
                        }`}
                      >
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-sans text-sm">
                          {item.id === 'copy-email' && copied ? 'Copied' : item.label}
                        </span>
                        {item.hint && <span className="block truncate font-sans text-xs text-muted">{item.hint}</span>}
                      </span>
                      {i === active && <CornerDownLeft size={14} className="text-muted" aria-hidden="true" />}
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-4 border-t border-ivory/[0.08] px-4 py-2.5 font-sans text-[0.7rem] text-muted">
              <span><kbd className="font-mono">↑↓</kbd> move</span>
              <span><kbd className="font-mono">↵</kbd> open</span>
              <span className="ml-auto"><kbd className="font-mono">⌘K</kbd> or <kbd className="font-mono">/</kbd> anywhere</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
