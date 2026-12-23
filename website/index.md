---
layout: home
title: Oxyfin
titleTemplate: Native Jellyfin Desktop Client

hero:
  name: Oxyfin
  text: Native Jellyfin desktop client
  tagline: Browse and play your Jellyfin movies and shows in a fast, native desktop app written in Rust with Slint and libmpv. No Electron, no web view.
  image:
    src: /logo.svg
    alt: Oxyfin logo
  actions:
    - theme: brand
      text: Download
      link: /download/
    - theme: alt
      text: User Docs
      link: /docs/getting-started
    - theme: alt
      text: Contribute
      link: /contributing/getting-started

features:
  - icon: ⚡
    title: Truly Native Performance
    details: Drawn natively with Slint and powered by libmpv with hardware decoding. Low memory footprint, instant navigation and crisp HiDPI support.
  - icon: 🎬
    title: Full-Featured Playback
    details: Direct play or server transcoding, trickplay thumbnails, chapters, intro/credits skipping, subtitle search, audio/subtitle delay and custom mpv.conf.
  - icon: 🖥️
    title: Deep Desktop Integration
    details: System media controls (MPRIS on Linux, SMTC on Windows, Now Playing on macOS), keyboard navigation, Quick Connect and LAN server discovery.
  - icon: 🔍
    title: Seerr & Discord Ready
    details: Optional Seerr integration to search and request missing titles directly from Oxyfin, plus opt-in Discord Rich Presence with TMDB posters.
  - icon: 🔒
    title: Private by Design
    details: Zero telemetry, zero analytics. Tokens are stored in your system keyring and logs are automatically scrubbed before sharing.
  - icon: 🌍
    title: Open Source & Cross-Platform
    details: Licensed under GPL-3.0 with builds for Linux (Flatpak, AppImage, Nix), Windows and macOS, plus English and French translations.
---

<HomeShowcase />
