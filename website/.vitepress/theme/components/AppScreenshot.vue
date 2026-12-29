<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{ name: string; height: number; alt: string; eager?: boolean }>()
</script>

<template>
  <img
    class="screenshot"
    :src="withBase(`/screenshots/app-${name}-1906.webp`)"
    :srcset="`${withBase(`/screenshots/app-${name}-960.webp`)} 960w, ${withBase(`/screenshots/app-${name}-1906.webp`)} 1906w`"
    sizes="(min-width: 1264px) 1200px, calc(100vw - 48px)"
    width="1906"
    :height="height"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
  />
</template>

<style scoped>
.screenshot {
  width: 100%;
  height: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

@media (min-width: 768px) {
  .screenshot {
    border-radius: 12px;
  }
}
</style>
