import { RELEASES_API, type GitHubRelease } from './github'

// Both data loaders need the releases: one request serves them for a minute.
const MAX_AGE = 60_000
const ATTEMPTS = 3
let cached: { at: number; releases: Promise<GitHubRelease[]> } | null = null

async function request(): Promise<GitHubRelease[]> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'oxyfin-website-builder',
  }
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${RELEASES_API}?per_page=30`, {
    headers,
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw new Error(`GitHub API returned ${response.status} ${response.statusText}`)
  const releases = ((await response.json()) as GitHubRelease[]).filter((r) => !r.draft)
  if (releases.length === 0) throw new Error('GitHub API returned no release')
  return releases
}

async function load(): Promise<GitHubRelease[]> {
  // Vercel and GitHub Actions set these. A deployment without releases would replace a good one,
  // so the build fails there; a local build goes on without them.
  const required = Boolean(process.env.CI || process.env.VERCEL)
  for (let attempt = 1; ; attempt++) {
    try {
      return await request()
    } catch (err) {
      if (required && attempt < ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 2_000))
        continue
      }
      if (required) throw new Error(`[releases] Could not load the Oxyfin releases: ${err}`, { cause: err })
      console.warn('[releases] Building without the Oxyfin releases.', err)
      return []
    }
  }
}

export function fetchReleases(): Promise<GitHubRelease[]> {
  if (!cached || Date.now() - cached.at > MAX_AGE) cached = { at: Date.now(), releases: load() }
  return cached.releases
}
