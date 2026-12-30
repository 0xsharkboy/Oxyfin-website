---
description: Connect Oxyfin to your Jellyfin server and start watching. Requirements, first launch and what the app supports today.
---

# Getting Started

**Oxyfin** is a native Jellyfin desktop client for Linux, Windows and macOS, written in Rust. Its interface is drawn natively with [Slint](https://slint.dev) and video playback is powered by [libmpv](https://mpv.io) with hardware decoding when available: no web view, no Electron, and no embedded browser.

::: info Scope
Oxyfin currently covers **movies and shows** on a single Jellyfin server. Music, a TV mode, offline downloads and SyncPlay are not implemented yet. See the [Roadmap & Known Limits](/docs/roadmap) for planned work.
:::

## Requirements

| Component | Supported versions & details |
| --- | --- |
| **Jellyfin server** | **10.10 or later**. Tested against 10.10, 10.11 and 12.4. Older servers are refused when connecting. |
| **Linux** | x86_64 for the Flatpak bundle and AppImage (glibc 2.35 or later). Wayland (including HiDPI) and X11. On X11, Oxyfin prefers EGL for direct VAAPI and falls back to GLX (VAAPI copy mode) when EGL is unavailable. |
| **Windows** | Windows 10 or later, 64-bit (`x86_64`). Built and smoke-tested in CI on every change. |
| **macOS** | macOS 11 or later, Apple Silicon and Intel in a single universal app. Tested on macOS 15; macOS 11 to 14 are untested. |

::: tip Platform maturity
Oxyfin is developed and used mostly on Linux. Windows and macOS builds are newer and less battle-tested. Keeping the screen awake during playback is currently Linux-only.
:::

## First sign-in

1. Install Oxyfin using the [Download page](/download/) or the [Installation guide](/docs/installation).
2. Launch Oxyfin and enter your Jellyfin server address, or pick a server automatically discovered under **On your network**.
3. Sign in using your username and password, or choose **Use Quick Connect** and approve the code from a device that is already signed in.

Oxyfin stores the access token issued by the server in your system keyring and remembers your session for the next launch.

## Languages

Oxyfin supports **English** and **French**, automatically picked from your system locale (`LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `LANG`) or overridden in **Settings**. Want to add your language? See the [Translations guide](/contributing/translations).
