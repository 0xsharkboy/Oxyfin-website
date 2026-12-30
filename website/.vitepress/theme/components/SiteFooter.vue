<script setup lang="ts">
import { withBase } from 'vitepress'
import { DONATE_URL, REPO_URL } from '../../data/github'
</script>

<template>
  <footer class="site-footer">
    <div class="oxy-container inner">
      <div class="legal">
        <p>GPL-3.0. Not affiliated with Jellyfin.</p>
        <p class="artwork">
          Artwork in the screenshots belongs to its respective owners and was fetched by Jellyfin from TMDB.
        </p>
      </div>
      <nav aria-label="Project">
        <a :href="withBase('/contributing/getting-started')">Contribute</a>
        <a :href="withBase('/docs/roadmap')">Roadmap</a>
        <a :href="`${REPO_URL}/issues/new/choose`">Report an issue</a>
        <a :href="DONATE_URL">Donate</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--vp-c-divider);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--vp-c-text-2);
}

.inner {
  display: flex;
  flex-direction: column-reverse;
  gap: 16px;
  padding-top: 24px;
  padding-bottom: 40px;
}

.artwork {
  margin-top: 4px;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}

a:hover {
  color: var(--vp-c-text-1);
}

@media (min-width: 768px) {
  .inner {
    flex-direction: row;
    justify-content: space-between;
    gap: 32px;
    padding-top: 32px;
    padding-bottom: 48px;
  }

  nav {
    flex-shrink: 0;
  }
}
</style>
