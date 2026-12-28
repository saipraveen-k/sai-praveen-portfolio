'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Star, GitCommitHorizontal, BookMarked, Users, ArrowUpRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import CountUp from '@/components/fx/CountUp'
import { loadGitHub, type GitHubData } from '@/lib/github'

// GitHub's own language colours for the ones that show up here
const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  Java: '#B07219',
  HTML: '#E34C26',
  CSS: '#663399',
  'C++': '#F34B7D',
  C: '#555555',
  Kotlin: '#A97BFF',
  Shell: '#89E051',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Dart: '#00B4AB',
  PHP: '#4F5D95',
}
const colorFor = (lang: string | null) => (lang && LANG_COLORS[lang]) || '#9C8CFF'

function timeAgo(iso: string, now: number) {
  const s = Math.max(0, (now - new Date(iso).getTime()) / 1000)
  const units: [number, string][] = [
    [31536000, 'year'],
    [2592000, 'month'],
    [604800, 'week'],
    [86400, 'day'],
    [3600, 'hour'],
    [60, 'minute'],
  ]
  for (const [secs, name] of units) {
    const n = Math.floor(s / secs)
    if (n >= 1) return `${n} ${name}${n > 1 ? 's' : ''} ago`
  }
  return 'just now'
}

const WEEKS = 13

const CACHE_KEY = 'gh-activity-v1'

export default function GitHubPanel({ initial }: { initial: GitHubData | null }) {
  const [fetched, setFetched] = useState<GitHubData | null>(initial)
  const [failed, setFailed] = useState(false)

  // Fallback: the server couldn't reach GitHub, so ask from the visitor's browser
  useEffect(() => {
    if (initial) return
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null') as GitHubData | null
      if (cached && Date.now() - new Date(cached.fetchedAt).getTime() < 3600_000) {
        setFetched(cached)
        return
      }
    } catch {
      /* storage unavailable */
    }
    loadGitHub()
      .then((d) => {
        setFetched(d)
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(d))
        } catch {
          /* storage unavailable */
        }
      })
      .catch(() => setFailed(true))
  }, [initial])

  if (failed) return null
  if (!fetched) return <GitHubSkeleton />
  return <GitHubView data={fetched} />
}

function GitHubSkeleton() {
  return (
    <section id="github" className="section-padding border-t border-ivory/[0.07]" aria-busy="true" aria-label="Loading GitHub activity">
      <div className="container-wide">
        <div className="h-4 w-20 rounded bg-ivory/[0.06] mb-6 animate-pulse" />
        <div className="h-10 w-80 max-w-full rounded-lg bg-ivory/[0.06] mb-10 animate-pulse" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-2xl border border-ivory/[0.06] bg-secondary/50 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-4">
          <div className="h-72 rounded-2xl border border-ivory/[0.06] bg-secondary/50 animate-pulse" />
          <div className="h-72 rounded-2xl border border-ivory/[0.06] bg-secondary/50 animate-pulse" />
        </div>
      </div>
    </section>
  )
}

function GitHubView({ data }: { data: GitHubData }) {
  const now = new Date(data.fetchedAt).getTime()

  // 13-week grid ending today, Sunday-first columns like GitHub's graph
  const grid = useMemo(() => {
    const end = new Date(data.fetchedAt)
    end.setUTCHours(0, 0, 0, 0)
    const start = new Date(end)
    start.setUTCDate(end.getUTCDate() - end.getUTCDay() - (WEEKS - 1) * 7)
    const cells: { date: string; count: number; future: boolean }[] = []
    for (let i = 0; i < WEEKS * 7; i++) {
      const d = new Date(start)
      d.setUTCDate(start.getUTCDate() + i)
      const key = d.toISOString().slice(0, 10)
      cells.push({ date: key, count: data.activity[key] ?? 0, future: d > end })
    }
    return cells
  }, [data])

  const totalCommits = grid.reduce((s, c) => s + c.count, 0)
  const activeDays = grid.filter((c) => c.count > 0).length
  const max = Math.max(1, ...grid.map((c) => c.count))
  const level = (n: number) => (n === 0 ? 0 : Math.min(4, Math.ceil((n / max) * 4)))
  const shades = ['bg-ivory/[0.05]', 'bg-gold/30', 'bg-gold/55', 'bg-gold-light/80', 'bg-signal']

  const stats = [
    { label: 'Public repositories', value: data.publicRepos, Icon: BookMarked },
    { label: 'Commits in 13 weeks', value: totalCommits, Icon: GitCommitHorizontal },
    { label: 'Stars earned', value: data.stars, Icon: Star },
    { label: 'Followers', value: data.followers, Icon: Users },
  ]

  return (
    <section id="github" className="section-padding border-t border-ivory/[0.07]" aria-labelledby="github-heading">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <SectionLabel index="08" className="mb-5">
              GitHub
            </SectionLabel>
            <h2
              id="github-heading"
              className="font-sans font-semibold text-ivory leading-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Shipping, live from GitHub
            </h2>
            <p className="font-sans text-muted leading-relaxed" suppressHydrationWarning>
              Pulled from the GitHub API and refreshed every hour. Last checked {timeAgo(data.fetchedAt, Date.now())}.
            </p>
          </div>
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-ivory/15 bg-secondary/60 px-5 py-2.5 font-sans text-sm text-ivory transition-colors hover:border-gold/60"
          >
            <Github size={15} />
            Follow on GitHub
            <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4">
          {stats.map(({ label, value, Icon }) => (
            <div key={label} className="rounded-2xl border border-ivory/[0.08] bg-secondary/60 p-5">
              <Icon size={16} className="text-signal mb-4" aria-hidden="true" />
              <p className="font-sans text-3xl font-semibold tracking-tight text-ivory">
                <CountUp to={value} />
              </p>
              <p className="font-sans text-xs text-muted mt-1">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-4">
          {/* Activity graph */}
          <div className="rounded-2xl border border-ivory/[0.08] bg-secondary/60 p-5 md:p-6 overflow-hidden">
            <div className="flex items-baseline justify-between mb-5">
              <h3 className="font-sans text-sm font-medium text-ivory">Commit activity</h3>
              <p className="font-sans text-xs text-muted">{activeDays} active days</p>
            </div>
            <div className="pb-1">
              <div
                className="grid grid-flow-col gap-[4px] md:gap-[5px] w-full"
                style={{ gridTemplateRows: 'repeat(7, auto)', gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 24px))`, justifyContent: 'space-between' }}
                role="img"
                aria-label={`${totalCommits} commits over ${activeDays} active days in the last 13 weeks`}
              >
                {grid.map((c, i) => (
                  <motion.span
                    key={c.date}
                    title={c.future ? undefined : `${c.count} commit${c.count === 1 ? '' : 's'} on ${c.date}`}
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: c.future ? 0 : 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (Math.floor(i / 7) * 0.035) + (i % 7) * 0.01, duration: 0.3 }}
                    className={`block aspect-square w-full rounded-[4px] ${shades[level(c.count)]}`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end gap-1.5 font-sans text-[0.7rem] text-muted">
              Less
              {shades.map((s) => (
                <span key={s} className={`h-[10px] w-[10px] rounded-[3px] ${s}`} aria-hidden="true" />
              ))}
              More
            </div>

            {/* Languages */}
            {data.languages.length > 0 && (
              <div className="mt-6 pt-5 border-t border-ivory/[0.07]">
                <h3 className="font-sans text-sm font-medium text-ivory mb-3">Languages across repos</h3>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-ivory/[0.05]">
                  {data.languages.map((l, i) => (
                    <motion.span
                      key={l.name}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.share * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
                      style={{ backgroundColor: colorFor(l.name) }}
                      className="h-full"
                    />
                  ))}
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {data.languages.map((l) => (
                    <li key={l.name} className="flex items-center gap-1.5 font-sans text-xs text-ivory/80">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colorFor(l.name) }} aria-hidden="true" />
                      {l.name}
                      <span className="text-muted">{Math.round(l.share * 100)}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Recently pushed */}
          <div className="rounded-2xl border border-ivory/[0.08] bg-secondary/60 p-5 md:p-6">
            <h3 className="font-sans text-sm font-medium text-ivory mb-3">Recently pushed</h3>
            <ul className="divide-y divide-ivory/[0.06]">
              {data.recent.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 py-3 -mx-2 px-2 rounded-lg transition-colors hover:bg-ivory/[0.03]"
                  >
                    <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full rounded-full" style={{ backgroundColor: colorFor(r.language) }} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate font-mono text-[0.82rem] text-ivory group-hover:text-signal transition-colors">
                          {r.name}
                        </span>
                        {r.stars > 0 && (
                          <span className="flex items-center gap-0.5 font-sans text-[0.7rem] text-muted">
                            <Star size={11} /> {r.stars}
                          </span>
                        )}
                      </span>
                      {r.description && (
                        <span className="mt-0.5 block truncate font-sans text-xs text-muted">{r.description}</span>
                      )}
                    </span>
                    <span className="shrink-0 font-sans text-[0.7rem] text-muted pt-0.5">{timeAgo(r.pushedAt, now)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
