<script setup lang="ts">
import DefaultTheme, { useSidebar } from 'vitepress/theme'
import SiteFooter from './components/SiteFooter.vue'

const { hasSidebar } = useSidebar()
</script>

<template>
  <DefaultTheme.Layout :class="{ 'with-sidebar': hasSidebar }">
    <template #layout-bottom><SiteFooter /></template>
  </DefaultTheme.Layout>
</template>
