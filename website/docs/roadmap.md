---
description: What Oxyfin supports today, its known limits and the features planned for this native Jellyfin desktop client.
---

# Roadmap & Known Limits

The canonical roadmap lives in [`ROADMAP.md`](https://github.com/0xsharkboy/Oxyfin/blob/main/ROADMAP.md) in the Oxyfin repository. A feature is marked done only when implemented and tested.

## Milestones

### Milestone 0: Foundations (Complete)
- [x] Rust workspace and Nix dev shell
- [x] CI on Linux, Windows and macOS
- [x] Native video rendering (Slint + libmpv) on Wayland (HiDPI) and X11 (direct VAAPI via EGL)

### Milestone 1: Core Experience (Complete)
- [x] Sign in (password & Quick Connect, remembered session)
- [x] Home screen (featured banner, Continue Watching, Next Up, Recently Added)
- [x] Libraries (poster grid, sort, filters) & Search
- [x] Movie and series details (seasons, episodes)
- [x] Player (direct play, controls, audio & subtitle menu, shortcuts, resume & progress sync, next episode)
- [x] English & French UI with gettext translation support
- [x] Linux packages (Flatpak, Nix)

### Milestone 2: Everyday Comfort (Complete)
- [x] Media keys and MPRIS (Linux)
- [x] Trickplay thumbnails, chapters, intro/recap/credits skipping
- [x] Subtitle settings, audio & subtitle delay, online subtitle search & download
- [x] Transcoding and quality selection, buffer size setting & buffered range indicator
- [x] Remember audio and subtitle choices per series, next-episode countdown & autoplay
- [x] Playback statistics, screen-awake inhibitor (Linux), fullscreen launch flag
- [x] "More like this", cast & crew pages, collections, local server discovery, Quick Connect device authorization
- [x] Optional Discord Rich Presence
- [x] AUR package (`oxyfin-git`) ready in repository

### Milestone 3: Robustness & Reach
- [x] Official Windows zip, macOS universal dmg, Linux Flatpak bundle and Linux AppImage built and smoke-tested in CI
- [x] Media keys on Windows (SMTC) and macOS (MPNowPlayingInfoCenter)
- [x] Direct VAAPI on X11 via EGL
- [x] Opt-in update notification in downloadable packages
- [ ] Complete third-party license notices for the remaining prebuilt Windows libmpv components and AppImage runtime

### Milestone 4: New Uses
- [x] Requests through a Seerr server (search, request, follow, cancel, delete media)
- [ ] Gamepad and remote navigation, TV mode
- [ ] Music and other media types
- [ ] Offline downloads
- [ ] SyncPlay

## Known Limits

- **External VobSub subtitles (`.idx`/`.sub`)**: Jellyfin does not serve both files directly, so selecting one triggers a server conversion that burns the subtitles into the video.
- **Undecodable video detection**: Detected when mpv has no decoder or plays audio for 3 s without video, offering a server conversion. A video that decodes into a corrupted picture is not automatically detected; lower the quality manually to trigger server conversion.
- **Unsigned packages & macOS 11 to 14**: Packages are not signed or notarized, so browsers, SmartScreen and Gatekeeper may warn on first run. macOS builds target macOS 11+ but have only been tested on macOS 15.
- **macOS TLS roots**: HTTPS streams are verified by OpenSSL against roots exported from the macOS Keychain once per launch. Apple-specific partial distrust, revocation or per-app trust policies are not enforced by OpenSSL.
- **Flatpak updates**: The standalone Flatpak bundle does not auto-update yet (Oxyfin is not on Flathub yet).
- **Linux AppImage audio & GPU**: Requires glibc 2.35+ and host audio/graphics libraries (PulseAudio or PipeWire's PulseAudio service, ALSA, VAAPI or NVIDIA driver 530+). AMD VAAPI has been tested on Wayland and XWayland; NVIDIA is untested.
