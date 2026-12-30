<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import CommandLine from './CommandLine.vue'
import { formatDate, formatSize, useLatestRelease, useSystem, type System } from '../composables/release'
import { DONATE_URL, REPO_URL, type ReleaseAsset } from '../../data/github'

const { release, releaseUrl } = useLatestRelease()
const visitorSystem = useSystem()

interface Package {
  name: string
  text?: string
  asset?: ReleaseAsset | null
  downloadable: boolean
  command?: string
}

interface SystemSection {
  id: System
  name: string
  requirement: string
  packages: Package[]
  note?: string
}

const sections = computed<SystemSection[]>(() => {
  const p = release.value?.platforms
  const tag = release.value ? `/${release.value.tagName}` : ''
  const all: SystemSection[] = [
    {
      id: 'linux',
      name: 'Linux',
      requirement: 'x86_64, on Wayland or X11.',
      packages: [
        {
          name: 'Flatpak',
          text: 'Works on any distribution with Flatpak.',
          asset: p?.flatpak,
          downloadable: true,
          command: 'flatpak install --user oxyfin-*.flatpak',
        },
        {
          name: 'AppImage',
          text: 'Needs glibc 2.35 or later.',
          asset: p?.appimage,
          downloadable: true,
          command: 'chmod +x oxyfin-*.AppImage && ./oxyfin-*.AppImage',
        },
        { name: 'Nix', downloadable: false, command: `nix run github:0xsharkboy/Oxyfin${tag}` },
      ],
    },
    {
      id: 'windows',
      name: 'Windows',
      requirement: 'Windows 10 or later, 64-bit.',
      packages: [
        {
          name: 'Zip',
          text: 'Extract the folder and run oxyfin.exe, keeping libmpv-2.dll next to it.',
          asset: p?.windows,
          downloadable: true,
        },
      ],
      note: 'The build is not signed. If SmartScreen warns you, choose More info, then Run anyway.',
    },
    {
      id: 'macos',
      name: 'macOS',
      requirement: 'macOS 11 or later, Apple Silicon and Intel.',
      packages: [
        {
          name: 'Disk image',
          text: 'Open it and drag Oxyfin to Applications.',
          asset: p?.macos,
          downloadable: true,
        },
      ],
      note: 'The app is not notarized. For the first launch, right-click Oxyfin in Applications and choose Open, then Open again. If no Open button shows, go to System Settings, Privacy & Security, and choose Open Anyway.',
    },
  ]
  // The system of the visitor comes first.
  return all.sort((a, b) => Number(b.id === visitorSystem.value) - Number(a.id === visitorSystem.value))
})

const primarySystem = computed(() => visitorSystem.value ?? 'linux')

function downloadLabel(asset?: ReleaseAsset | null): string {
  const size = formatSize(asset)
  return size ? `Download, ${size}` : 'Download'
}
</script>

<template>
  <main class="oxy-page">
    <header class="oxy-container oxy-page-header">
      <h1 class="oxy-hero-title">Download Oxyfin</h1>
      <p class="oxy-lead">
        <template v-if="release"
          >Version {{ release.version }}, released on {{ formatDate(release.publishedAt) }}.
        </template>
        You need a Jellyfin server 10.10 or later.
      </p>
    </header>

    <section v-for="section in sections" :id="section.id" :key="section.id" class="oxy-container oxy-split system">
      <div>
        <h2 class="oxy-section-title">{{ section.name }}</h2>
        <p class="muted">{{ section.requirement }}</p>
      </div>
      <div>
        <div v-for="(item, index) in section.packages" :key="item.name" class="oxy-row package">
          <div class="head">
            <div>
              <h3>{{ item.name }}</h3>
              <p v-if="item.text" class="muted">{{ item.text }}</p>
            </div>
            <a
              v-if="item.downloadable"
              class="oxy-button"
              :class="{ primary: section.id === primarySystem && index === 0 }"
              :href="item.asset?.downloadUrl ?? releaseUrl"
              :aria-label="`${downloadLabel(item.asset)}, ${section.name} ${item.name}`"
              >{{ downloadLabel(item.asset) }}</a
            >
          </div>
          <CommandLine v-if="item.command" :command="item.command" />
        </div>
        <p v-if="section.note" class="muted">{{ section.note }}</p>
        <p v-if="section.id === 'macos'" class="muted donate">
          Notarizing it takes a paid Apple developer account.
          <a class="oxy-link" :href="DONATE_URL">Help fund it on Ko-fi</a>
        </p>
      </div>
    </section>

    <section class="oxy-container oxy-split system last">
      <div>
        <h2 class="oxy-section-title">Check your download</h2>
        <p class="muted">Each release has a SHA256SUMS file.</p>
      </div>
      <div>
        <CommandLine command="sha256sum -c SHA256SUMS --ignore-missing" />
        <div class="links">
          <a class="oxy-link" :href="release?.platforms.checksums?.downloadUrl ?? releaseUrl">Get SHA256SUMS</a>
          <a class="oxy-link" :href="withBase('/docs/installation#checking-a-download')"
            >Commands for Windows and macOS</a
          >
          <a class="oxy-link" :href="`${REPO_URL}/releases`">Older versions</a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.system {
  padding-bottom: 56px;
  scroll-margin-top: calc(var(--vp-nav-height) + 24px);
}

.muted {
  color: var(--vp-c-text-2);
}

.oxy-section-title + .muted {
  margin-top: 8px;
}

.donate {
  margin-top: 12px;
}

.package {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  padding: 24px 0;
}

.head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.head h3 {
  font-size: 20px;
  font-weight: 600;
  line-height: 26px;
}

.head p {
  margin-top: 4px;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  margin-top: 20px;
}

@media (min-width: 768px) {
  .system {
    padding-bottom: 96px;
  }

  .head {
    flex-wrap: nowrap;
  }

  .last {
    padding-bottom: 136px;
  }
}
</style>
