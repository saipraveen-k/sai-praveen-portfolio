import GitHubPanel from './GitHubPanel'
import { loadGitHub, type GitHubData } from '@/lib/github'

export default async function GitHubSection() {
  let data: GitHubData | null = null
  try {
    // cached for an hour, then refreshed in the background
    data = await loadGitHub({
      headers: {
        'User-Agent': 'sai-praveen-portfolio',
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 3600 },
    })
  } catch (err) {
    // Shared hosting IPs hit GitHub's anonymous rate limit easily;
    // the panel then loads the data from the visitor's browser instead.
    console.warn('[github] server fetch failed, falling back to the browser:', (err as Error).message)
  }
  return <GitHubPanel initial={data} />
}
