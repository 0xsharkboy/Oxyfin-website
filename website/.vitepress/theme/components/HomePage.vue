<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import AppScreenshot from './AppScreenshot.vue'
import { formatDate, formatSize, useLatestRelease, useSystem } from '../composables/release'

const { release, releaseUrl } = useLatestRelease()
const system = useSystem()

const SYSTEM_NAMES = { linux: 'Linux', windows: 'Windows', macos: 'macOS' }
const downloadLabel = computed(() =>
  system.value ? `Download for ${SYSTEM_NAMES[system.value]}` : 'See downloads',
)
const downloadLink = computed(() => withBase(system.value ? `/download/#${system.value}` : '/download/'))
const title = computed(() => (release.value ? `Download ${release.value.version}` : 'Download'))

const features = [
  {
    name: 'Playback',
    text: 'Direct play with hardware decoding when available, or a server transcode at the quality you pick. Chapters, trickplay thumbnails, intro skipping and subtitle search.',
  },
  {
    name: 'Desktop',
    text: 'Media keys and system media controls on Linux, Windows and macOS, with keyboard navigation throughout the app.',
  },
  {
    name: 'Requests',
    text: 'Connect a Seerr server to find titles missing from your library and request them, season by season for a show.',
  },
  { name: 'Privacy', text: 'No telemetry and no analytics.' },
]

const packages = computed(() => {
  const p = release.value?.platforms
  return [
    { system: 'Linux', format: 'Flatpak, x86_64', asset: p?.flatpak },
    { system: 'Linux', format: 'AppImage, x86_64, glibc 2.35 or later', asset: p?.appimage },
    { system: 'Windows', format: 'Zip, Windows 10 or later, 64-bit', asset: p?.windows },
    { system: 'macOS', format: 'Disk image, macOS 11 or later, Apple Silicon and Intel', asset: p?.macos },
  ]
})

const systems = [
  { name: 'Linux', detail: 'Flatpak, AppImage, Nix' },
  { name: 'Windows', detail: 'Windows 10 or later' },
  { name: 'macOS', detail: 'macOS 11 or later' },
]
</script>

<template>
  <main class="oxy-page">
    <header class="oxy-container hero">
      <h1 class="oxy-hero-title">A native Jellyfin client for your desktop</h1>
      <div class="intro">
        <p class="oxy-lead">
          Browse and play your movies and shows in an app of its own. Written in Rust, with video through
          libmpv.
        </p>
        <div class="actions">
          <a class="oxy-button primary" :href="downloadLink">{{ downloadLabel }}</a>
          <a class="oxy-button" :href="withBase('/docs/getting-started')">Read the docs</a>
        </div>
        <p class="version">
          <template v-if="release">Version {{ release.version }} for</template><template v-else>For</template>
          Linux, Windows and macOS.
        </p>
      </div>
    </header>

    <div class="oxy-container shots">
      <AppScreenshot
        name="home"
        :height="1253"
        alt="Home screen of Oxyfin, with a movie to resume and the Continue Watching row"
        eager
      />
      <AppScreenshot
        class="narrow-only"
        name="library"
        :height="1253"
        alt="Movie library of Oxyfin, a grid of posters with filters and sorting"
      />
    </div>

    <section class="oxy-container oxy-split features">
      <h2 class="oxy-section-title">What it does</h2>
      <dl>
        <div v-for="feature in features" :key="feature.name" class="oxy-row feature">
          <dt>{{ feature.name }}</dt>
          <dd>{{ feature.text }}</dd>
        </div>
      </dl>
    </section>

    <div class="oxy-container wide-only">
      <AppScreenshot
        name="player"
        :height="1073"
        alt="Player of Oxyfin, with the audio and subtitle menu open"
      />
    </div>

    <section class="oxy-container oxy-split download">
      <div>
        <h2 class="oxy-section-title">{{ title }}</h2>
        <p class="note">
          <template v-if="release">Released on {{ formatDate(release.publishedAt) }}. </template>
          Needs a Jellyfin server 10.10 or later.
        </p>
      </div>
      <ul class="wide-only">
        <li v-for="item in packages" :key="item.format" class="oxy-row package">
          <strong>{{ item.system }}</strong>
          <span>{{ item.format }}</span>
          <span>{{ formatSize(item.asset) }}</span>
          <a
            class="oxy-link"
            :href="item.asset?.downloadUrl ?? releaseUrl"
            :aria-label="`Download for ${item.system}, ${item.format}`"
            >Download</a
          >
        </li>
      </ul>
      <div class="narrow-only">
        <ul>
          <li v-for="item in systems" :key="item.name" class="oxy-row system">
            <strong>{{ item.name }}</strong>
            <span>{{ item.detail }}</span>
          </li>
        </ul>
        <a class="oxy-link all" :href="withBase('/download/')">See all downloads</a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero {
  padding-top: 36px;
  padding-bottom: 32px;
}

.intro {
  margin-top: 14px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.version {
  margin-top: 20px;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--vp-c-text-2);
}

.shots {
  display: grid;
  gap: 12px;
}

.features {
  padding-top: 56px;
  padding-bottom: 40px;
}

.feature {
  padding: 16px 0;
}

.feature dt {
  font-weight: 600;
}

.feature dd {
  margin: 4px 0 0;
  color: var(--vp-c-text-2);
}

.download {
  padding-top: 16px;
  padding-bottom: 56px;
}

.note {
  margin-top: 8px;
  max-width: 320px;
  color: var(--vp-c-text-2);
}

.package {
  display: grid;
  grid-template-columns: 72px 1fr auto auto;
  gap: 24px;
  padding: 20px 0;
}

.package span,
.system span {
  color: var(--vp-c-text-2);
}

.package .oxy-link {
  text-align: right;
}

.system {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
}

.all {
  display: inline-block;
  margin-top: 12px;
  padding: 8px 0;
}

.wide-only {
  display: none;
}

@media (min-width: 768px) {
  .wide-only {
    display: block;
  }

  .narrow-only {
    display: none;
  }

  .features,
  .download {
    padding-top: 96px;
    padding-bottom: 96px;
  }

  .feature {
    padding: 24px 0;
  }
}

@media (min-width: 960px) {
  .hero {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 48px;
    padding-top: 88px;
    padding-bottom: 72px;
  }

  .hero h1 {
    max-width: 680px;
  }

  .intro {
    flex-shrink: 0;
    width: 400px;
    margin-top: 0;
  }

  .features,
  .download {
    padding-top: 136px;
    padding-bottom: 136px;
  }

  .feature {
    display: grid;
    grid-template-columns: minmax(120px, 200px) 1fr;
    gap: 32px;
  }

  .feature dt {
    font-size: 20px;
    line-height: 26px;
  }

  .feature dd {
    margin-top: 0;
  }
}
</style>
