---
description: Browse your Jellyfin libraries, control playback and learn the keyboard shortcuts of Oxyfin on Linux, Windows and macOS.
---

# Usage & Shortcuts

## Browsing & Libraries

- **Home screen**: Featured banner, Continue Watching, Next Up and Recently Added rows.
- **Libraries**: Movie and show poster grids with sorting, genre filters, watch-state filters, favorites and collections.
- **Detail pages**: Movie and series pages (seasons, episodes, "More like this"), plus cast and crew pages.
- **Hover & Context Menu**: Hover over any poster for an instant details card, or right-click (or press `Shift + F10`) to play, resume, mark as watched or remove from Continue Watching.
- **Authorize another device**: Approve another client's Quick Connect code directly from Oxyfin's Settings.

## Playback

- **Direct play & transcoding**: Plays directly through libmpv with hardware decoding when available, or requests a server transcode at the quality you choose. If mpv cannot decode a video, Oxyfin offers a server conversion.
- **Progress & Next Episode**: Automatic resume and progress sync with Jellyfin, plus a next-episode countdown with optional autoplay.
- **Audio & Subtitles**: Track selection remembered per series, audio and subtitle delay adjustments, subtitle styling settings, and online subtitle search/download through your Jellyfin server's providers. Image subtitles (PGS, VobSub) are burned in by the server during a conversion.
- **Navigation**: Chapter markers on the seek bar and in the chapters menu, buffered range indicator, trickplay thumbnails on hover, and manual or automatic intro, recap and credits skipping.
- **Power features**: Playback statistics overlay (`I`), playback speed, time remaining toggle, configurable buffer size, fullscreen launch flag (`--fullscreen`) and optional [`mpv.conf`](/docs/configuration#mpv-options).

## Desktop Integration

- **System media controls**: MPRIS on Linux, Windows media flyout (SMTC), and macOS Now Playing / Control Center.
- **Screen awake**: Keeps the display awake during playback (Linux).
- **Keyboard-first**: Full keyboard navigation and an in-app shortcuts overlay triggered with `?`.

## Keyboard Shortcuts

Press `?` anywhere in Oxyfin to open the complete shortcuts overlay. The most frequently used shortcuts:

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `Space` | Play or pause | `F` / `F11` | Toggle fullscreen |
| `←` `→` | Seek back or forward 10 s | `↑` `↓` | Volume up / down |
| `M` | Mute / unmute | `[` `]` | Playback speed |
| `P` `N` | Previous or next episode | `S` | Skip intro or credits |
| `PgUp` `PgDn` | Previous or next chapter | `Z` `X` | Subtitle delay |
| `Ctrl -` `Ctrl +` | Audio delay | `I` | Playback statistics |
| `Esc` | Back / close overlay | `Shift F10` | Open item context menu |
