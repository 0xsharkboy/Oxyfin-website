<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { data as buildReleases, type OxyfinRelease, type ReleaseAsset } from '../../data/releases.data'
import {
  Download,
  ShieldCheck,
  Terminal,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Package,
} from 'lucide-vue-next'

type DetectedOS = 'linux' | 'windows' | 'macos' | 'unknown'

const detectedOS = ref<DetectedOS>('unknown')
const release = ref<OxyfinRelease | null>(buildReleases.latestStable ?? buildReleases.latest)
const loadingLive = ref(false)

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return ''
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(1)} MB`
}

function formatDate(iso: string): string {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const versionLabel = computed(() => release.value?.version ?? 'latest')
const tagLabel = computed(() => release.value?.tagName ?? 'latest')
const releasesUrl = computed(
  () => release.value?.htmlUrl ?? 'https://github.com/0xsharkboy/Oxyfin/releases/latest',
)

interface DownloadCard {
  id: string
  os: DetectedOS
  title: string
  subtitle: string
  badge: string
  asset: ReleaseAsset | null
  installHint: string
  command?: string
}

const cards = computed<DownloadCard[]>(() => {
  const p = release.value?.platforms
  return [
    {
      id: 'flatpak',
      os: 'linux',
      title: 'Linux (Flatpak)',
      subtitle: 'x86_64 bundle, works on any distro with Flatpak',
      badge: 'Recommended on Linux',
      asset: p?.flatpak ?? null,
      installHint: 'Install for your user, then launch from your applications menu:',
      command: 'flatpak install --user oxyfin-*.flatpak',
    },
    {
      id: 'appimage',
      os: 'linux',
      title: 'Linux (AppImage)',
      subtitle: 'x86_64, glibc 2.35+ (Ubuntu 22.04, Debian 12, Fedora 36+)',
      badge: 'Portable + zsync updates',
      asset: p?.appimage ?? null,
      installHint: 'Make executable and run directly (supports Gear Lever & AppImageUpdate):',
      command: 'chmod +x oxyfin-*.AppImage && ./oxyfin-*.AppImage',
    },
    {
      id: 'windows',
      os: 'windows',
      title: 'Windows',
      subtitle: 'Windows 10 or later, 64-bit (x86_64)',
      badge: 'Portable ZIP',
      asset: p?.windows ?? null,
      installHint: 'Extract the archive and run oxyfin.exe, keeping libmpv-2.dll beside it.',
    },
    {
      id: 'macos',
      os: 'macos',
      title: 'macOS',
      subtitle: 'macOS 11 or later, Apple Silicon & Intel',
      badge: 'Universal DMG',
      asset: p?.macos ?? null,
      installHint: 'Open the disk image and drag Oxyfin into Applications.',
    },
  ]
})

const sortedCards = computed(() => {
  if (detectedOS.value === 'unknown') return cards.value
  return [...cards.value].sort((a, b) => {
    const aMatch = a.os === detectedOS.value ? 0 : 1
    const bMatch = b.os === detectedOS.value ? 0 : 1
    return aMatch - bMatch
  })
})

onMounted(async () => {
  const ua = navigator.userAgent.toLowerCase()
  if (ua.includes('win')) detectedOS.value = 'windows'
  else if (ua.includes('mac')) detectedOS.value = 'macos'
  else if (ua.includes('linux')) detectedOS.value = 'linux'

  // If built offline without GitHub data, fetch the latest release client-side as a fallback.
  if (!release.value) {
    loadingLive.value = true
    try {
      const res = await fetch('https://api.github.com/repos/0xsharkboy/Oxyfin/releases/latest', {
        headers: { Accept: 'application/vnd.github+json' },
      })
      if (res.ok) {
        const raw = await res.json()
        const assets: ReleaseAsset[] = (raw.assets ?? []).map((a: Record<string, unknown>) => ({
          name: String(a.name ?? ''),
          downloadUrl: String(a.browser_download_url ?? ''),
          size: Number(a.size ?? 0),
          downloadCount: Number(a.download_count ?? 0),
        }))
        const find = (re: RegExp) => assets.find((a) => re.test(a.name)) ?? null
        release.value = {
          id: Number(raw.id ?? 0),
          tagName: String(raw.tag_name ?? ''),
          version: String(raw.tag_name ?? '').replace(/^v/i, ''),
          name: String(raw.name ?? raw.tag_name ?? ''),
          publishedAt: String(raw.published_at ?? raw.created_at ?? ''),
          htmlUrl: String(raw.html_url ?? ''),
          prerelease: Boolean(raw.prerelease),
          body: String(raw.body ?? ''),
          bodyHtml: '',
          assets,
          platforms: {
            windows: find(/windows-x86_64\.zip$/i),
            macos: find(/macos-universal\.dmg$/i),
            flatpak: find(/linux-x86_64\.flatpak$/i),
            appimage: find(/linux-x86_64\.AppImage$/i),
            checksums: find(/^SHA256SUMS$/i),
          },
        }
      }
    } catch {
      // Keep fallback link to GitHub Releases.
    } finally {
      loadingLive.value = false
    }
  }
})
</script>

<template>
  <div class="oxy-dl">
    <header class="oxy-dl-hero">
      <div class="oxy-pill">
        <span class="oxy-dot" />
        <span v-if="release">Oxyfin {{ tagLabel }}</span>
        <span v-else-if="loadingLive">Checking latest GitHub release...</span>
        <span v-else>Latest GitHub Release</span>
      </div>
      <h1>Download Oxyfin</h1>
      <p class="oxy-dl-lead">
        Native desktop packages built automatically by CI for Linux, Windows and macOS.
        Requires a Jellyfin 10.10+ server.
      </p>
      <div v-if="release" class="oxy-dl-meta">
        <span>Released {{ formatDate(release.publishedAt) }}</span>
        <span aria-hidden="true">&middot;</span>
        <a :href="releasesUrl" target="_blank" rel="noreferrer">
          GitHub Release <ExternalLink :size="13" class="inline-icon" />
        </a>
        <span aria-hidden="true">&middot;</span>
        <a href="/changelogs/">View Changelogs</a>
      </div>
    </header>

    <section class="oxy-dl-grid">
      <article
        v-for="card in sortedCards"
        :key="card.id"
        class="oxy-dl-card"
        :class="{ highlighted: detectedOS !== 'unknown' && card.os === detectedOS }"
      >
        <div class="oxy-dl-card-top">
          <div>
            <h2>{{ card.title }}</h2>
            <p class="oxy-dl-sub">{{ card.subtitle }}</p>
          </div>
          <span class="oxy-badge">{{ card.badge }}</span>
        </div>

        <p class="oxy-dl-hint">{{ card.installHint }}</p>
        <pre v-if="card.command" class="oxy-cmd"><code>{{ card.command }}</code></pre>

        <div class="oxy-dl-actions">
          <a
            v-if="card.asset"
            :href="card.asset.downloadUrl"
            class="oxy-btn-primary"
          >
            <Download :size="16" />
            <span>Download {{ card.asset.name.split('.').pop() }}</span>
            <span v-if="card.asset.size" class="oxy-size">{{ formatBytes(card.asset.size) }}</span>
          </a>
          <a
            v-else
            :href="releasesUrl"
            target="_blank"
            rel="noreferrer"
            class="oxy-btn-primary"
          >
            <Download :size="16" />
            <span>Download from GitHub</span>
          </a>
          <span v-if="card.asset" class="oxy-filename">{{ card.asset.name }}</span>
        </div>
      </article>
    </section>

    <section class="oxy-dl-extra">
      <div class="oxy-info-card">
        <div class="oxy-info-title">
          <ShieldCheck :size="18" class="oxy-icon" />
          <h3>Verify your download (SHA-256)</h3>
        </div>
        <p>
          Every release includes a <code>SHA256SUMS</code> file. Because packages are currently
          unsigned, browsers, Windows SmartScreen or macOS Gatekeeper may warn on first download or launch.
        </p>
        <div class="oxy-checksum-row">
          <a
            v-if="release?.platforms.checksums"
            :href="release.platforms.checksums.downloadUrl"
            class="oxy-btn-secondary"
          >
            <CheckCircle2 :size="15" />
            <span>Download SHA256SUMS</span>
          </a>
          <a href="/docs/installation#checking-a-download" class="oxy-text-link">
            Verification &amp; SmartScreen / Gatekeeper guide &rarr;
          </a>
        </div>
      </div>

      <div class="oxy-info-card">
        <div class="oxy-info-title">
          <Terminal :size="18" class="oxy-icon" />
          <h3>Nix, AUR &amp; From Source</h3>
        </div>
        <p>On Linux with Nix flakes enabled, run Oxyfin without cloning:</p>
        <pre class="oxy-cmd"><code>nix run github:0xsharkboy/Oxyfin/{{ tagLabel === 'latest' ? '' : tagLabel }}</code></pre>
        <p class="oxy-small-note">
          Looking for AUR, Flathub, CI nightlies or building from source?
          See the <a href="/docs/installation#other-ways-to-install">full installation guide</a>.
        </p>
      </div>
    </section>

    <div class="oxy-notice">
      <AlertTriangle :size="18" class="oxy-notice-icon" />
      <div>
        <strong>Unsigned packages notice:</strong>
        On Windows, click <em>More info</em> &rarr; <em>Run anyway</em> in SmartScreen.
        On macOS, right-click Oxyfin in Applications and choose <em>Open</em> (or use
        <em>System Settings &rsaquo; Privacy &amp; Security &rsaquo; Open Anyway</em>).
      </div>
    </div>

    <div class="oxy-all-releases">
      <Package :size="16" />
      <span>Need an older version or CI development artifact?</span>
      <a href="https://github.com/0xsharkboy/Oxyfin/releases" target="_blank" rel="noreferrer">
        Browse all releases on GitHub
      </a>
    </div>
  </div>
</template>

<style scoped>
.oxy-dl {
  max-width: 1080px;
  margin: 0 auto;
  padding: 40px 24px 72px;
}

.oxy-dl-hero {
  text-align: center;
  margin-bottom: 40px;
}

.oxy-dl-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(30px, 4vw, 44px);
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--vp-c-text-1);
}

.oxy-dl-lead {
  max-width: 620px;
  margin: 0 auto 14px;
  font-size: 16px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.oxy-dl-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.oxy-dl-meta a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.oxy-dl-meta a:hover {
  text-decoration: underline;
}

.inline-icon {
  display: inline-block;
  vertical-align: -2px;
}

.oxy-dl-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 18px;
  margin-bottom: 28px;
}

.oxy-dl-card {
  display: flex;
  flex-direction: column;
  padding: 22px;
  border-radius: 14px;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.oxy-dl-card:hover {
  border-color: var(--vp-c-brand-1);
}

.oxy-dl-card.highlighted {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 1px rgba(76, 201, 240, 0.25);
}

.oxy-dl-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.oxy-dl-card h2 {
  margin: 0 0 4px;
  font-size: 19px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  border: none;
}

.oxy-dl-sub {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.oxy-badge {
  flex-shrink: 0;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.oxy-dl-hint {
  margin: 0 0 10px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.oxy-cmd {
  margin: 0 0 14px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--oxy-border);
  overflow-x: auto;
  font-size: 12.5px;
  color: var(--vp-c-text-1);
}

.oxy-dl-actions {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.oxy-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 10px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.18s ease;
}

.oxy-btn-primary:hover {
  background: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-hover-text);
}

.oxy-size {
  font-size: 12px;
  opacity: 0.8;
  font-weight: 500;
}

.oxy-filename {
  font-size: 12px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
  text-align: center;
}

.oxy-dl-extra {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 18px;
  margin-bottom: 24px;
}

.oxy-info-card {
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
}

.oxy-info-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.oxy-info-title h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.oxy-icon {
  color: var(--vp-c-brand-1);
}

.oxy-info-card p {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.oxy-checksum-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.oxy-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--oxy-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
}

.oxy-btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
}

.oxy-text-link {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.oxy-text-link:hover {
  text-decoration: underline;
}

.oxy-small-note {
  margin-bottom: 0 !important;
  font-size: 13px !important;
}

.oxy-small-note a {
  color: var(--vp-c-brand-1);
}

.oxy-notice {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 18px;
  border-radius: 12px;
  border: 1px solid rgba(251, 191, 36, 0.35);
  background: rgba(251, 191, 36, 0.08);
  font-size: 14px;
  line-height: 1.55;
  color: var(--vp-c-text-1);
  margin-bottom: 24px;
}

.oxy-notice-icon {
  flex-shrink: 0;
  color: var(--oxy-warning);
  margin-top: 2px;
}

.oxy-all-releases {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.oxy-all-releases a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
</style>
