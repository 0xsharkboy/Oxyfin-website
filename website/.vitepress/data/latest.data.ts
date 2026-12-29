import { defineLoader } from 'vitepress'
import { fetchReleases } from './fetch-releases'
import { normalizeRelease, type OxyfinRelease } from './github'

declare const data: OxyfinRelease | null
export { data }

export default defineLoader({
  async load(): Promise<OxyfinRelease | null> {
    const releases = await fetchReleases()
    const latest = releases.find((r) => !r.prerelease) ?? releases[0]
    return latest ? normalizeRelease(latest) : null
  },
})
