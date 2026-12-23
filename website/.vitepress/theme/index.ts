import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import HomeShowcase from './components/HomeShowcase.vue'
import DownloadPage from './components/DownloadPage.vue'
import ChangelogsPage from './components/ChangelogsPage.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeShowcase', HomeShowcase)
    app.component('DownloadPage', DownloadPage)
    app.component('ChangelogsPage', ChangelogsPage)
  },
} satisfies Theme
