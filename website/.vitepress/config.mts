import { defineConfig } from 'vitepress'

const SITE_URL = 'https://oxyfin.0xsharkboy.dev'
const DESCRIPTION =
  'A native Jellyfin desktop client for Linux, Windows and macOS, written in Rust with Slint and libmpv.'

export default defineConfig({
  title: 'Oxyfin',
  description: DESCRIPTION,
  lang: 'en-US',
  appearance: 'force-dark',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0b0d12' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Oxyfin' }],
    ['meta', { property: 'og:title', content: 'Oxyfin - Native Jellyfin Desktop Client' }],
    ['meta', { property: 'og:description', content: DESCRIPTION }],
    ['meta', { property: 'og:url', content: SITE_URL }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/screenshots/home.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Oxyfin - Native Jellyfin Desktop Client' }],
    ['meta', { name: 'twitter:description', content: DESCRIPTION }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/screenshots/home.png` }],
  ],

  sitemap: {
    hostname: SITE_URL,
  },

  themeConfig: {
    logo: '/mark.svg',
    siteTitle: 'Oxyfin',

    nav: [
      { text: 'Download', link: '/download/' },
      { text: 'Docs', link: '/docs/getting-started', activeMatch: '^/(docs|contributing)/' },
      { text: 'Changelog', link: '/changelogs/' },
      { text: 'GitHub', link: 'https://github.com/0xsharkboy/Oxyfin', noIcon: true },
    ],

    sidebar: {
      '/docs/': [
        {
          text: 'User guide',
          items: [
            { text: 'Getting started', link: '/docs/getting-started' },
            { text: 'Installation', link: '/docs/installation' },
            { text: 'Usage and shortcuts', link: '/docs/usage' },
            { text: 'Integrations', link: '/docs/integrations' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'Files and mpv.conf', link: '/docs/configuration' },
            { text: 'Privacy and security', link: '/docs/privacy' },
            { text: 'Roadmap', link: '/docs/roadmap' },
            { text: 'Getting help', link: '/docs/help' },
          ],
        },
      ],
      '/contributing/': [
        {
          text: 'Developer guide',
          items: [
            { text: 'Getting started', link: '/contributing/getting-started' },
            { text: 'Architecture', link: '/contributing/architecture' },
            { text: 'Workflow and commits', link: '/contributing/workflow' },
            { text: 'Standards and testing', link: '/contributing/testing' },
          ],
        },
        {
          text: 'Translation and packaging',
          items: [
            { text: 'Translations', link: '/contributing/translations' },
            { text: 'Packaging and releases', link: '/contributing/packaging' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
    },
  },
})
