<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps<{ command: string }>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.command)
  } catch {
    return
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="command">
    <pre tabindex="0"><code>{{ command }}</code></pre>
    <button type="button" aria-live="polite" @click="copy">{{ copied ? 'Copied' : 'Copy' }}</button>
  </div>
</template>

<style scoped>
.command {
  display: flex;
  align-items: center;
  border-radius: 8px;
  background: var(--oxy-elevated);
}

pre {
  margin: 0;
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  overflow-x: auto;
  scrollbar-width: none;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 20px;
}

button {
  flex-shrink: 0;
  min-width: 72px;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--vp-c-text-2);
}

button:hover {
  color: var(--vp-c-text-1);
}
</style>
