import { defineConfig } from 'vitepress'

const SITE_URL = 'https://oxyfin.0xsharkboy.dev'
const DESCRIPTION =
  'A native Jellyfin desktop client for Linux, Windows and macOS, written in Rust with Slint and libmpv.'

export default defineConfig({
  title: 'Oxyfin',
  description: DESCRIPTION,
  lang: 'en-US',
  appearance: 'dark',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
      },
    ],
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
    logo: '/logo.svg',
    siteTitle: 'Oxyfin',

    nav: [
      { text: 'Download', link: '/download/' },
      { text: 'Docs', link: '/docs/getting-started', activeMatch: '/docs/' },
      { text: 'Contribute', link: '/contributing/getting-started', activeMatch: '/contributing/' },
      { text: 'Changelogs', link: '/changelogs/' },
      {
        text: 'Project',
        items: [
          { text: 'Roadmap', link: '/docs/roadmap' },
          { text: 'GitHub Repository', link: 'https://github.com/0xsharkboy/Oxyfin' },
          { text: 'GitHub Releases', link: 'https://github.com/0xsharkboy/Oxyfin/releases' },
          { text: 'Discussions', link: 'https://github.com/0xsharkboy/Oxyfin/discussions' },
          { text: 'Report an Issue', link: 'https://github.com/0xsharkboy/Oxyfin/issues/new/choose' },
        ],
      },
    ],

    sidebar: {
      '/docs/': [
        {
          text: 'User Guide',
          items: [
            { text: 'Getting Started', link: '/docs/getting-started' },
            { text: 'Installation', link: '/docs/installation' },
            { text: 'Usage & Shortcuts', link: '/docs/usage' },
            { text: 'Integrations (Seerr & Discord)', link: '/docs/integrations' },
          ],
        },
        {
          text: 'Configuration & Reference',
          items: [
            { text: 'Files & mpv.conf', link: '/docs/configuration' },
            { text: 'Privacy & Security', link: '/docs/privacy' },
            { text: 'Roadmap & Known Limits', link: '/docs/roadmap' },
            { text: 'Getting Help', link: '/docs/help' },
          ],
        },
      ],
      '/contributing/': [
        {
          text: 'Developer Guide',
          items: [
            { text: 'Getting Started', link: '/contributing/getting-started' },
            { text: 'Architecture', link: '/contributing/architecture' },
            { text: 'Workflow & Commits', link: '/contributing/workflow' },
            { text: 'Code Standards & Testing', link: '/contributing/testing' },
          ],
        },
        {
          text: 'Localization & Distribution',
          items: [
            { text: 'Translations', link: '/contributing/translations' },
            { text: 'Packaging & Releases', link: '/contributing/packaging' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/0xsharkboy/Oxyfin' },
    ],

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
    },

    footer: {
      message: 'Released under the GPL-3.0 License. Not affiliated with Jellyfin.',
      copyright: 'Oxyfin by 0xsharkboy',
    },
  },
})
