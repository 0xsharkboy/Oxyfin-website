<script setup lang="ts">
import { data as releases } from '../../data/releases.data'
import { REPO_URL } from '../../data/github'
import { formatDate } from '../composables/release'
</script>

<template>
  <main class="oxy-page">
    <header class="oxy-container oxy-page-header">
      <h1 class="oxy-hero-title">Changelog</h1>
      <p class="oxy-lead">
        What changed in each release. Every change is in
        <a class="oxy-link" :href="`${REPO_URL}/blob/main/CHANGELOG.md`">CHANGELOG.md</a>.
      </p>
    </header>

    <p v-if="releases.length === 0" class="oxy-container empty">
      The releases could not be loaded.
      <a class="oxy-link" :href="`${REPO_URL}/releases`">See them on GitHub</a>.
    </p>

    <div v-else class="oxy-container list">
      <article v-for="release in releases" :id="release.tagName" :key="release.tagName" class="oxy-row oxy-split">
        <div class="version">
          <h2 class="oxy-section-title">
            <a :href="`#${release.tagName}`">{{ release.version }}</a>
          </h2>
          <p>
            {{ formatDate(release.publishedAt) }}<template v-if="release.prerelease">, pre-release</template>
          </p>
          <a class="oxy-link" :href="release.htmlUrl" :aria-label="`Files of ${release.version} on GitHub`"
            >Files on GitHub</a
          >
        </div>
        <div class="notes">
          <div class="summary" v-html="release.summaryHtml" />
          <div class="highlights" v-html="release.highlightsHtml" />
        </div>
      </article>
    </div>
  </main>
</template>

<style scoped>
.list {
  padding-bottom: 40px;
}

.empty {
  padding-bottom: 96px;
}

article {
  padding: 32px 0 56px;
  scroll-margin-top: var(--vp-nav-height);
}

.version p {
  margin: 8px 0;
  color: var(--vp-c-text-2);
}

.notes {
  overflow-wrap: anywhere;
}

.summary {
  font-size: 17px;
  line-height: 26px;
}

.highlights {
  margin-top: 20px;
  color: var(--vp-c-text-2);
}

.notes :deep(ul) {
  display: grid;
  gap: 10px;
  padding-left: 18px;
  list-style: disc;
}

.notes :deep(li)::marker {
  color: var(--oxy-border);
}

.notes :deep(p + ul),
.notes :deep(ul + p),
.notes :deep(li > ul) {
  margin-top: 10px;
}

.notes :deep(a) {
  color: var(--vp-c-brand-1);
}

.notes :deep(a:hover) {
  text-decoration: underline;
}

.notes :deep(code) {
  padding: 2px 5px;
  border-radius: 4px;
  background: var(--oxy-elevated);
  font-family: var(--vp-font-family-mono);
  font-size: 0.875em;
}

@media (min-width: 768px) {
  article {
    padding-bottom: 72px;
  }
}
</style>
