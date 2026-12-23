import { defineLoader } from 'vitepress'
import MarkdownIt from 'markdown-it'

export interface ReleaseAsset {
  name: string
  downloadUrl: string
  size: number
  downloadCount: number
}

export interface PlatformAssets {
  windows: ReleaseAsset | null
  macos: ReleaseAsset | null
  flatpak: ReleaseAsset | null
  appimage: ReleaseAsset | null
  checksums: ReleaseAsset | null
}

export interface OxyfinRelease {
  id: number
  tagName: string
  version: string
  name: string
  publishedAt: string
  htmlUrl: string
  prerelease: boolean
  body: string
  bodyHtml: string
  assets: ReleaseAsset[]
  platforms: PlatformAssets
}

export interface ReleasesData {
  latestStable: OxyfinRelease | null
  latest: OxyfinRelease | null
  releases: OxyfinRelease[]
  fetchedAt: string
  source: 'github' | 'fallback'
}

interface GitHubAsset {
  name: string
  browser_download_url: string
  size: number
  download_count: number
}

interface GitHubRelease {
  id: number
  tag_name: string
  name: string | null
  published_at: string | null
  created_at: string
  html_url: string
  draft: boolean
  prerelease: boolean
  body: string | null
  assets: GitHubAsset[]
}

const REPO = '0xsharkboy/Oxyfin'
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: false,
})

function matchPlatforms(assets: ReleaseAsset[]): PlatformAssets {
  const find = (re: RegExp) => assets.find((a) => re.test(a.name)) ?? null
  return {
    windows: find(/windows-x86_64\.zip$/i),
    macos: find(/macos-universal\.dmg$/i),
    flatpak: find(/linux-x86_64\.flatpak$/i),
    appimage: find(/linux-x86_64\.AppImage$/i),
    checksums: find(/^SHA256SUMS$/i),
  }
}

function normalizeRelease(raw: GitHubRelease): OxyfinRelease {
  const assets: ReleaseAsset[] = (raw.assets ?? []).map((a) => ({
    name: a.name,
    downloadUrl: a.browser_download_url,
    size: a.size,
    downloadCount: a.download_count,
  }))
  const version = raw.tag_name.replace(/^v/i, '')
  const body = (raw.body ?? '').trim()

  return {
    id: raw.id,
    tagName: raw.tag_name,
    version,
    name: raw.name?.trim() || `Oxyfin ${version}`,
    publishedAt: raw.published_at || raw.created_at,
    htmlUrl: raw.html_url,
    prerelease: raw.prerelease,
    body,
    bodyHtml: body ? md.render(body) : '<p>No release notes provided.</p>',
    assets,
    platforms: matchPlatforms(assets),
  }
}

const FALLBACK_DATA: ReleasesData = {
  latestStable: null,
  latest: null,
  releases: [],
  fetchedAt: new Date().toISOString(),
  source: 'fallback',
}

declare const data: ReleasesData
export { data }

export default defineLoader({
  async load(): Promise<ReleasesData> {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'oxyfin-website-builder',
    }
    const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    try {
      const response = await fetch(
        `https://api.github.com/repos/${REPO}/releases?per_page=30`,
        { headers },
      )
      if (!response.ok) {
        console.warn(
          `[releases.data] GitHub API returned ${response.status} ${response.statusText}; using fallback.`,
        )
        return { ...FALLBACK_DATA, fetchedAt: new Date().toISOString() }
      }

      const rawReleases = (await response.json()) as GitHubRelease[]
      const releases = rawReleases
        .filter((r) => !r.draft)
        .map(normalizeRelease)

      const latestStable = releases.find((r) => !r.prerelease) ?? null
      const latest = releases[0] ?? null

      return {
        latestStable,
        latest,
        releases,
        fetchedAt: new Date().toISOString(),
        source: 'github',
      }
    } catch (err) {
      console.warn('[releases.data] Failed to fetch GitHub releases; using fallback.', err)
      return { ...FALLBACK_DATA, fetchedAt: new Date().toISOString() }
    }
  },
})
