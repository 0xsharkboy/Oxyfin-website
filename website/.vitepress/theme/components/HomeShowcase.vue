<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as releasesData } from '../../data/releases.data'
import { Download, BookOpen, GitBranch, Sparkles, MonitorPlay } from 'lucide-vue-next'

interface Shot {
  id: string
  label: string
  src: string
  caption: string
}

const shots: Shot[] = [
  {
    id: 'home',
    label: 'Home',
    src: '/screenshots/home.png',
    caption: 'Featured banner, Continue Watching, Next Up and Recently Added rows.',
  },
  {
    id: 'player',
    label: 'Player',
    src: '/screenshots/player.png',
    caption: 'Hardware-accelerated libmpv playback with audio, subtitle, chapter and quality menus.',
  },
  {
    id: 'movie-details',
    label: 'Movie Details',
    src: '/screenshots/movie-details.png',
    caption: 'Rich media pages with cast, crew, collections and similar titles.',
  },
  {
    id: 'movie-library',
    label: 'Library',
    src: '/screenshots/movie-library.png',
    caption: 'Fast poster grids with genre filters, watch-state filters and sorting.',
  },
  {
    id: 'hover-card',
    label: 'Hover Details',
    src: '/screenshots/hover-card.png',
    caption: 'Instant metadata preview cards when hovering any poster.',
  },
  {
    id: 'context-menu',
    label: 'Context Menu',
    src: '/screenshots/context-menu.png',
    caption: 'Quick actions to play, resume, mark as watched or remove from Continue Watching.',
  },
]

const activeId = ref<string>('home')
const activeShot = computed(() => shots.find((s) => s.id === activeId.value) ?? shots[0])

const latestRelease = computed(() => releasesData.latestStable ?? releasesData.latest)
const formattedDate = computed(() => {
  if (!latestRelease.value?.publishedAt) return ''
  return new Date(latestRelease.value.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
})
</script>

<template>
  <section class="oxy-showcase">
    <div v-if="latestRelease" class="oxy-release-strip">
      <a class="oxy-release-pill" href="/download/">
        <span class="oxy-dot" />
        <span>Latest release: <strong>{{ latestRelease.tagName }}</strong></span>
        <span v-if="formattedDate" class="oxy-release-date">({{ formattedDate }})</span>
      </a>
      <a class="oxy-release-link" href="/changelogs/">Read release notes &rarr;</a>
    </div>

    <div class="oxy-section-header">
      <div class="oxy-pill">
        <MonitorPlay :size="15" />
        <span>Interface Preview</span>
      </div>
      <h2>Designed for your desktop, not a browser tab</h2>
      <p>
        Built natively with Slint and libmpv in Rust. No Electron, no embedded web view,
        fast startup and crisp HiDPI rendering across Linux, Windows and macOS.
      </p>
    </div>

    <div class="oxy-tabs" role="tablist" aria-label="Oxyfin screenshots">
      <button
        v-for="shot in shots"
        :key="shot.id"
        type="button"
        role="tab"
        :aria-selected="activeId === shot.id"
        class="oxy-tab"
        :class="{ active: activeId === shot.id }"
        @click="activeId = shot.id"
      >
        {{ shot.label }}
      </button>
    </div>

    <figure class="oxy-stage">
      <div class="oxy-window-bar" aria-hidden="true">
        <span class="oxy-window-dot" />
        <span class="oxy-window-dot" />
        <span class="oxy-window-dot" />
        <span class="oxy-window-title">Oxyfin &middot; {{ activeShot.label }}</span>
      </div>
      <img :src="activeShot.src" :alt="activeShot.caption" loading="lazy" />
      <figcaption>{{ activeShot.caption }}</figcaption>
    </figure>

    <p class="oxy-attribution">
      Artwork in screenshots belongs to its respective owners and was fetched by Jellyfin from TMDB
      using placeholder media on a demo server.
    </p>

    <div class="oxy-cta-grid">
      <a href="/download/" class="oxy-cta-card primary">
        <Download :size="22" class="oxy-cta-icon" />
        <div>
          <h3>Download Oxyfin</h3>
          <p>Official builds for Linux (Flatpak &amp; AppImage), Windows and macOS, plus Nix.</p>
        </div>
      </a>
      <a href="/docs/getting-started" class="oxy-cta-card">
        <BookOpen :size="22" class="oxy-cta-icon" />
        <div>
          <h3>User Documentation</h3>
          <p>Quick Connect sign-in, keyboard shortcuts, Seerr requests and custom mpv.conf.</p>
        </div>
      </a>
      <a href="/contributing/getting-started" class="oxy-cta-card">
        <GitBranch :size="22" class="oxy-cta-icon" />
        <div>
          <h3>Contribute</h3>
          <p>Explore the Rust workspace, run the Nix dev shell, add translations or pick an issue.</p>
        </div>
      </a>
    </div>

    <div class="oxy-tech-bar">
      <span class="oxy-tech-label">
        <Sparkles :size="14" />
        Powered by
      </span>
      <span class="oxy-tech-chip">Rust (Edition 2024)</span>
      <span class="oxy-tech-chip">Slint UI</span>
      <span class="oxy-tech-chip">libmpv</span>
      <span class="oxy-tech-chip">Jellyfin 10.10+</span>
      <span class="oxy-tech-chip">GPL-3.0</span>
    </div>
  </section>
</template>

<style scoped>
.oxy-showcase {
  max-width: 1152px;
  margin: 0 auto;
  padding: 24px 24px 64px;
}

.oxy-release-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 48px;
}

.oxy-release-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  background: var(--oxy-surface-card);
  border: 1px solid var(--oxy-border);
  color: var(--vp-c-text-1);
  font-size: 14px;
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.oxy-release-pill:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--oxy-surface-hover);
}

.oxy-release-date {
  color: var(--vp-c-text-3);
  font-size: 13px;
}

.oxy-release-link {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.oxy-release-link:hover {
  text-decoration: underline;
}

.oxy-section-header {
  text-align: center;
  max-width: 680px;
  margin: 0 auto 28px;
}

.oxy-section-header h2 {
  margin: 14px 0 10px;
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  border: none;
}

.oxy-section-header p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.oxy-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
}

.oxy-tab {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
}

.oxy-tab:hover {
  color: var(--vp-c-text-1);
  background: var(--oxy-surface-hover);
  border-color: var(--vp-c-brand-1);
}

.oxy-tab.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-button-brand-text);
  font-weight: 600;
}

.oxy-stage {
  margin: 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
  box-shadow: var(--oxy-shadow);
}

.oxy-window-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--oxy-border);
  background: var(--vp-c-bg-alt);
}

.oxy-window-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--oxy-border);
}

.oxy-window-title {
  margin-left: 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-3);
}

.oxy-stage img {
  display: block;
  width: 100%;
  height: auto;
  background: #0b0d12;
}

.oxy-stage figcaption {
  padding: 12px 18px;
  font-size: 14px;
  color: var(--vp-c-text-2);
  border-top: 1px solid var(--oxy-border);
  text-align: center;
}

.oxy-attribution {
  margin: 12px 0 48px;
  text-align: center;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.oxy-cta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  margin-bottom: 36px;
}

.oxy-cta-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.oxy-cta-card:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--oxy-surface-hover);
  transform: translateY(-2px);
}

.oxy-cta-card.primary {
  border-color: rgba(76, 201, 240, 0.45);
}

.oxy-cta-icon {
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
  margin-top: 2px;
}

.oxy-cta-card h3 {
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.oxy-cta-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.oxy-tech-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
}

.oxy-tech-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-3);
  margin-right: 4px;
}

.oxy-tech-chip {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  background: var(--oxy-surface-card);
  border: 1px solid var(--oxy-border);
  color: var(--vp-c-text-2);
}
</style>
