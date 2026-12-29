import { computed, onMounted, ref } from 'vue'
import { data as builtRelease } from '../../data/latest.data'
import {
  RELEASES_API,
  REPO_URL,
  normalizeRelease,
  type OxyfinRelease,
  type ReleaseAsset,
} from '../../data/github'

export type System = 'linux' | 'windows' | 'macos'

export function useLatestRelease() {
  const release = ref<OxyfinRelease | null>(builtRelease)
  const releaseUrl = computed(() => release.value?.htmlUrl ?? `${REPO_URL}/releases/latest`)

  // A site built while GitHub was unreachable asks for the release from the browser.
  onMounted(async () => {
    if (release.value) return
    try {
      const response = await fetch(`${RELEASES_API}/latest`)
      if (response.ok) release.value = normalizeRelease(await response.json())
    } catch {
      // The links then lead to the releases page on GitHub.
    }
  })

  return { release, releaseUrl }
}

/** The desktop system of the visitor, or null on a phone, on another system and before mounting. */
export function useSystem() {
  const system = ref<System | null>(null)
  onMounted(() => {
    const agent = navigator.userAgent
    if (/Android|iPhone|iPad|Mobile/i.test(agent)) return
    if (/Windows/i.test(agent)) system.value = 'windows'
    else if (/Macintosh/i.test(agent)) system.value = navigator.maxTouchPoints > 1 ? null : 'macos'
    else if (/Linux/i.test(agent)) system.value = 'linux'
  })
  return system
}

export function formatSize(asset: ReleaseAsset | null | undefined): string {
  return asset?.size ? `${Math.round(asset.size / 1_000_000)} MB` : ''
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
