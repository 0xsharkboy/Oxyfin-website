<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as releasesData } from '../../data/releases.data'
import { Calendar, ExternalLink, Tag, Download } from 'lucide-vue-next'

const showPrereleases = ref(true)

const filteredReleases = computed(() => {
  if (showPrereleases.value) return releasesData.releases
  return releasesData.releases.filter((r) => !r.prerelease)
})

function formatDate(iso: string): string {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
</script>

<template>
  <div class="oxy-cl">
    <header class="oxy-cl-header">
      <h1>Changelogs</h1>
      <p>
        Release notes synced automatically from
        <a href="https://github.com/0xsharkboy/Oxyfin/releases" target="_blank" rel="noreferrer">
          GitHub Releases
        </a>.
      </p>
      <div class="oxy-cl-controls">
        <button
          type="button"
          class="oxy-filter-btn"
          :class="{ active: showPrereleases }"
          @click="showPrereleases = true"
        >
          All releases ({{ releasesData.releases.length }})
        </button>
        <button
          type="button"
          class="oxy-filter-btn"
          :class="{ active: !showPrereleases }"
          @click="showPrereleases = false"
        >
          Stable only ({{ releasesData.releases.filter((r) => !r.prerelease).length }})
        </button>
      </div>
    </header>

    <div v-if="filteredReleases.length === 0" class="oxy-cl-empty">
      <p>No releases were loaded at build time.</p>
      <a href="https://github.com/0xsharkboy/Oxyfin/releases" target="_blank" rel="noreferrer">
        View all releases on GitHub &rarr;
      </a>
    </div>

    <div v-else class="oxy-cl-list">
      <article
        v-for="(rel, idx) in filteredReleases"
        :key="rel.id"
        :id="rel.tagName"
        class="oxy-cl-item"
      >
        <div class="oxy-cl-item-head">
          <div class="oxy-cl-title-group">
            <a :href="`#${rel.tagName}`" class="oxy-cl-anchor">
              <Tag :size="16" />
              <h2>{{ rel.name }}</h2>
            </a>
            <span v-if="idx === 0 && !rel.prerelease" class="oxy-tag latest">Latest</span>
            <span v-if="rel.prerelease" class="oxy-tag pre">Pre-release</span>
          </div>
          <div class="oxy-cl-meta">
            <span class="oxy-cl-date">
              <Calendar :size="14" />
              {{ formatDate(rel.publishedAt) }}
            </span>
            <a :href="rel.htmlUrl" target="_blank" rel="noreferrer" class="oxy-cl-gh">
              GitHub <ExternalLink :size="13" />
            </a>
          </div>
        </div>

        <div class="oxy-cl-body vp-doc" v-html="rel.bodyHtml" />

        <div v-if="rel.assets.length > 0" class="oxy-cl-assets">
          <span class="oxy-cl-assets-label">Assets:</span>
          <a
            v-for="asset in rel.assets.filter((a) => !a.name.endsWith('.zsync'))"
            :key="asset.name"
            :href="asset.downloadUrl"
            class="oxy-asset-chip"
          >
            <Download :size="12" />
            <span>{{ asset.name }}</span>
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.oxy-cl {
  max-width: 920px;
  margin: 0 auto;
  padding: 40px 24px 72px;
}

.oxy-cl-header {
  margin-bottom: 36px;
}

.oxy-cl-header h1 {
  margin: 0 0 10px;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.oxy-cl-header p {
  margin: 0 0 18px;
  font-size: 16px;
  color: var(--vp-c-text-2);
}

.oxy-cl-header a {
  color: var(--vp-c-brand-1);
}

.oxy-cl-controls {
  display: flex;
  gap: 8px;
}

.oxy-filter-btn {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
  color: var(--vp-c-text-2);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
}

.oxy-filter-btn.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-button-brand-text);
  font-weight: 600;
}

.oxy-cl-empty {
  padding: 36px;
  text-align: center;
  border-radius: 12px;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
}

.oxy-cl-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.oxy-cl-item {
  padding: 24px;
  border-radius: 14px;
  border: 1px solid var(--oxy-border);
  background: var(--oxy-surface-card);
}

.oxy-cl-item-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.oxy-cl-title-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.oxy-cl-anchor {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.oxy-cl-anchor h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  border: none;
}

.oxy-tag {
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
}

.oxy-tag.latest {
  background: rgba(74, 222, 128, 0.14);
  color: var(--oxy-watched);
}

.oxy-tag.pre {
  background: rgba(251, 191, 36, 0.14);
  color: var(--oxy-warning);
}

.oxy-cl-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13.5px;
  color: var(--vp-c-text-3);
}

.oxy-cl-date {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.oxy-cl-gh {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.oxy-cl-gh:hover {
  text-decoration: underline;
}

.oxy-cl-body {
  font-size: 14.5px;
}

.oxy-cl-body :deep(img) {
  border-radius: 10px;
  border: 1px solid var(--oxy-border);
  margin: 12px 0;
}

.oxy-cl-assets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}

.oxy-cl-assets-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-3);
}

.oxy-asset-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
  background: var(--vp-c-bg);
  border: 1px solid var(--oxy-border);
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.oxy-asset-chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>
