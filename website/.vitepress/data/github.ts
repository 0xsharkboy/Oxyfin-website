// Shape of the GitHub releases, shared by the build-time loader and the client-side fallback.

export const REPO_URL = 'https://github.com/0xsharkboy/Oxyfin'
export const DONATE_URL = 'https://ko-fi.com/0xsharkboy'
export const RELEASES_API = 'https://api.github.com/repos/0xsharkboy/Oxyfin/releases'

export interface ReleaseAsset {
  name: string
  downloadUrl: string
  size: number
}

export interface PlatformAssets {
  windows: ReleaseAsset | null
  macos: ReleaseAsset | null
  flatpak: ReleaseAsset | null
  appimage: ReleaseAsset | null
  checksums: ReleaseAsset | null
}

export interface OxyfinRelease {
  tagName: string
  version: string
  publishedAt: string
  htmlUrl: string
  prerelease: boolean
  platforms: PlatformAssets
}

export interface GitHubRelease {
  tag_name: string
  published_at: string | null
  created_at: string
  html_url: string
  draft: boolean
  prerelease: boolean
  body: string | null
  assets: { name: string; browser_download_url: string; size: number }[]
}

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

export function normalizeRelease(raw: GitHubRelease): OxyfinRelease {
  const assets = (raw.assets ?? []).map((a) => ({
    name: a.name,
    downloadUrl: a.browser_download_url,
    size: a.size,
  }))
  return {
    tagName: raw.tag_name,
    version: raw.tag_name.replace(/^v/i, ''),
    publishedAt: raw.published_at || raw.created_at,
    htmlUrl: raw.html_url,
    prerelease: raw.prerelease,
    platforms: matchPlatforms(assets),
  }
}
