'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skillCategories } from '@/data/skills'
import { achievements } from '@/data/achievements'
import { experiences } from '@/data/experience'
import { primaryDegree, minorPrograms } from '@/data/education'
import SectionLabel from '@/components/ui/SectionLabel'

type Line = { id: number; kind: 'in' | 'out'; body: ReactNode }

const PROMPT = 'guest@sai-praveen:~$'

const COMMANDS: { name: string; about: string }[] = [
  { name: 'whoami', about: 'who Sai is, in one line' },
  { name: 'projects', about: 'everything he has built' },
  { name: 'open <name>', about: 'open a project, e.g. open intentiq' },
  { name: 'skills', about: 'stack, grouped by area' },
  { name: 'wins', about: 'hackathon results and awards' },
  { name: 'experience', about: 'internships and roles' },
  { name: 'education', about: 'degrees' },
  { name: 'resume', about: 'open the resume PDF' },
  { name: 'contact', about: 'email and profiles' },
  { name: 'clear', about: 'clear the screen' },
]

const Accent = ({ children }: { children: ReactNode }) => <span className="text-signal">{children}</span>
const Dim = ({ children }: { children: ReactNode }) => <span className="text-muted">{children}</span>

function run(raw: string, open: (href: string, external?: boolean) => void): ReactNode | 'clear' {
  const input = raw.trim()
  const [cmd, ...rest] = input.split(/\s+/)
  const arg = rest.join(' ').toLowerCase()

  switch ((cmd ?? '').toLowerCase()) {
    case '':
      return null
    case 'help':
    case '?':
      return (
        <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5">
          {COMMANDS.map((c) => (
            <div key={c.name} className="contents">
              <Accent>{c.name}</Accent>
              <Dim>{c.about}</Dim>
            </div>
          ))}
        </div>
      )
    case 'whoami':
      return (
        <span>
          {profile.name} <Dim>—</Dim> {profile.title}, {profile.location}. {profile.heroParagraph}
        </span>
      )
    case 'ls':
    case 'projects':
      return (
        <div className="space-y-0.5">
          {projects.map((p) => (
            <div key={p.slug} className="grid sm:grid-cols-[17rem_1fr] sm:gap-4 mb-1 sm:mb-0">
              <Accent>{p.slug}</Accent>
              <Dim>{p.subtitle}</Dim>
            </div>
          ))}
          <div className="pt-1">
            <Dim>Type </Dim>open &lt;name&gt;<Dim> to view one.</Dim>
          </div>
        </div>
      )
    case 'open':
    case 'cd':
    case 'cat': {
      if (!arg) return <Dim>usage: open &lt;project&gt; — try “projects” for the list</Dim>
      const match = projects.find(
        (p) => p.slug === arg || p.slug.includes(arg.replace(/\s+/g, '-')) || p.title.toLowerCase().includes(arg)
      )
      if (!match) return <span>open: no project matching “{arg}”. Try <Accent>projects</Accent>.</span>
      open(`/projects/${match.slug}`)
      return <span>Opening <Accent>{match.title}</Accent>…</span>
    }
    case 'skills':
    case 'stack':
      return (
        <div className="space-y-1">
          {skillCategories.map((c) => (
            <div key={c.id}>
              <Accent>{c.title}</Accent>
              <Dim>: </Dim>
              {c.skills.map((s) => s.name).join(', ')}
            </div>
          ))}
        </div>
      )
    case 'wins':
    case 'achievements':
    case 'awards':
      return (
        <div className="space-y-0.5">
          {achievements.map((a) => (
            <div key={a.id}>
              <Accent>{a.rank}</Accent> <Dim>·</Dim> {a.event}
              {a.organizer ? <Dim> ({a.organizer})</Dim> : null} <Dim>{a.year}</Dim>
            </div>
          ))}
        </div>
      )
    case 'experience':
    case 'work':
      return (
        <div className="space-y-0.5">
          {experiences.map((e) => (
            <div key={e.id}>
              <Accent>{e.role}</Accent> <Dim>@</Dim> {e.organization} <Dim>{e.duration}</Dim>
            </div>
          ))}
        </div>
      )
    case 'education':
      return (
        <div className="space-y-0.5">
          <div>
            <Accent>{primaryDegree.degree}, {primaryDegree.field}</Accent> <Dim>·</Dim> {primaryDegree.institution}{' '}
            <Dim>{primaryDegree.duration}</Dim>
          </div>
          {minorPrograms.map((m) => (
            <div key={m.id}>
              <Accent>Minor: {m.title}</Accent> <Dim>·</Dim> {m.institution}
            </div>
          ))}
        </div>
      )
    case 'resume':
    case 'cv':
      open(profile.resume, true)
      return <span>Opening the resume in a new tab…</span>
    case 'contact':
    case 'email':
      return (
        <div className="space-y-0.5">
          <div><Dim>email    </Dim><a className="text-signal underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></div>
          <div><Dim>github   </Dim><a className="text-signal underline-offset-4 hover:underline" href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github.replace('https://', '')}</a></div>
          <div><Dim>linkedin </Dim><a className="text-signal underline-offset-4 hover:underline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin.replace('https://', '')}</a></div>
        </div>
      )
    case 'sudo':
      return <span>Permission granted only to recruiters. Try <Accent>contact</Accent> instead.</span>
    case 'clear':
      return 'clear'
    default:
      return (
        <span>
          command not found: {cmd}. Type <Accent>help</Accent> to see what you can run.
        </span>
      )
  }
}

export default function TerminalSection() {
  const [lines, setLines] = useState<Line[]>([])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(0)
  const booted = useRef(false)

  const push = (kind: Line['kind'], body: ReactNode) =>
    setLines((l) => [...l, { id: nextId.current++, kind, body }])

  const open = (href: string, external = false) => {
    if (external) window.open(href, '_blank', 'noopener,noreferrer')
    else setTimeout(() => (window.location.href = href), 450)
  }

  const submit = (cmd: string) => {
    push('in', cmd)
    const out = run(cmd, open)
    if (out === 'clear') {
      setLines([])
    } else if (out) {
      push('out', out)
    }
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 30))
    setCursor(-1)
    setValue('')
  }

  // greet once, when the section first scrolls into view
  useEffect(() => {
    const el = screenRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || booted.current) return
      booted.current = true
      push(
        'out',
        <span>
          Welcome. This terminal runs on the same data as the rest of the site. Type <Accent>help</Accent>, or tap a
          command below.
        </span>
      )
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = screenRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit(value)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(cursor + 1, history.length - 1)
      if (history[next] !== undefined) {
        setCursor(next)
        setValue(history[next])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = cursor - 1
      setCursor(Math.max(next, -1))
      setValue(next >= 0 ? history[next] : '')
    } else if (e.key === 'Tab') {
      const v = value.trim().toLowerCase()
      if (!v) return
      const names = COMMANDS.map((c) => c.name.split(' ')[0])
      const hit = names.find((n) => n.startsWith(v))
      if (hit) {
        e.preventDefault()
        setValue(hit + ' ')
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    }
  }

  const quick = ['whoami', 'projects', 'skills', 'wins', 'experience', 'contact']

  return (
    <section id="terminal" className="section-padding border-t border-ivory/[0.07]" aria-labelledby="terminal-heading">
      <div className="container-wide">
        <div className="mb-10 md:mb-12 max-w-2xl">
          <SectionLabel index="05" className="mb-5">Terminal</SectionLabel>
          <h2
            id="terminal-heading"
            className="font-sans font-semibold text-ivory leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Prefer the command line?
          </h2>
          <p className="font-sans text-muted leading-relaxed">
            Explore the portfolio the way you&apos;d explore a repo. Tab completes, the arrow keys walk your history, and{' '}
            <kbd className="rounded border border-ivory/10 px-1 font-mono text-xs">Ctrl L</kbd> clears.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-4xl"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-px rounded-2xl bg-gradient-to-br from-gold/50 via-transparent to-signal/40 blur-[2px]"
          />
          <div className="relative overflow-hidden rounded-2xl border border-ivory/10 bg-[#06070C]/95 shadow-[0_40px_100px_-30px_rgba(118,99,240,0.6)]">
            {/* Window bar */}
            <div className="flex items-center gap-2 border-b border-ivory/[0.07] bg-ivory/[0.02] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" aria-hidden="true" />
              <span className="ml-3 font-mono text-xs text-muted">sai-praveen — zsh</span>
            </div>

            {/* Screen */}
            <div
              ref={screenRef}
              onClick={() => inputRef.current?.focus({ preventScroll: true })}
              className="h-[360px] md:h-[400px] overflow-y-auto px-4 py-4 md:px-6 font-mono text-[0.78rem] md:text-[0.85rem] leading-relaxed text-ivory/90 cursor-text"
              role="log"
              aria-live="polite"
            >
              {lines.map((l) =>
                l.kind === 'in' ? (
                  <div key={l.id} className="mt-2 first:mt-0">
                    <span className="text-gold-light">{PROMPT}</span> {l.body}
                  </div>
                ) : (
                  <div key={l.id} className="whitespace-pre-wrap break-words">
                    {l.body}
                  </div>
                )
              )}
              <label className="mt-2 flex items-center gap-2">
                <span className="shrink-0 text-gold-light">{PROMPT}</span>
                <span className="sr-only">Terminal command</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKey}
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  className="min-w-0 flex-1 bg-transparent text-ivory caret-signal outline-none"
                  placeholder="type help"
                />
              </label>
            </div>

            {/* Quick commands (handy on phones) */}
            <div className="flex flex-wrap gap-2 border-t border-ivory/[0.07] px-4 py-3">
              {quick.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => submit(q)}
                  className="rounded-full border border-ivory/[0.1] bg-ivory/[0.03] px-3 py-1 font-mono text-xs text-ivory/80 transition-colors hover:border-signal/50 hover:text-ivory"
                >
                  {q}
                </button>
              ))}
              <Link href="/projects" className="ml-auto self-center font-sans text-xs text-muted hover:text-ivory">
                Skip to projects
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
