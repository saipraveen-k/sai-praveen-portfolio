// Shared by the server render (cached hourly) and the in-browser fallback.

export const GITHUB_USER = 'saipraveen-k'
const API = 'https://api.github.com'

export type GitHubData = {
  profileUrl: string
  publicRepos: number
  followers: number
  stars: number
  languages: { name: string; count: number; share: number }[]
  recent: {
    name: string
    url: string
    description: string | null
    language: string | null
    stars: number
    pushedAt: string
  }[]
  activity: Record<string, number>
  fetchedAt: string
}

type User = { public_repos: number; followers: number; html_url: string }
type Repo = {
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
}
type Event = { type: string; created_at: string; payload?: { size?: number; commits?: unknown[] } }

export function summarise(user: User, repos: Repo[], events: Event[]): GitHubData {
  const own = repos.filter((r) => !r.fork && !r.archived)

  const langCounts = new Map<string, number>()
  for (const r of own) if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1)
  const langTotal = [...langCounts.values()].reduce((a, b) => a + b, 0) || 1
  const languages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count, share: count / langTotal }))

  // commits per day from public push events (GitHub keeps the last 90 days)
  const activity: Record<string, number> = {}
  for (const e of events) {
    if (e.type !== 'PushEvent') continue
    const day = e.created_at.slice(0, 10)
    const commits = e.payload?.size ?? e.payload?.commits?.length ?? 1
    activity[day] = (activity[day] ?? 0) + Math.max(1, commits)
  }

  return {
    profileUrl: user.html_url,
    publicRepos: user.public_repos,
    followers: user.followers,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    languages,
    recent: own
      .slice()
      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      })),
    activity,
    fetchedAt: new Date().toISOString(),
  }
}

/** Fetch and summarise. `init` lets the server add caching and a token. */
export async function loadGitHub(init: RequestInit & { next?: { revalidate: number } } = {}): Promise<GitHubData> {
  const get = async <T,>(path: string): Promise<T> => {
    const res = await fetch(`${API}${path}`, {
      ...init,
      headers: { Accept: 'application/vnd.github+json', ...(init.headers ?? {}) },
    })
    if (!res.ok) throw new Error(`GitHub ${path} → ${res.status}`)
    return res.json() as Promise<T>
  }
  const [user, repos, events] = await Promise.all([
    get<User>(`/users/${GITHUB_USER}`),
    get<Repo[]>(`/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`),
    get<Event[]>(`/users/${GITHUB_USER}/events/public?per_page=100`).catch(() => [] as Event[]),
  ])
  return summarise(user, repos, events)
}
