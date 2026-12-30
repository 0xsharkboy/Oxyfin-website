---
description: Where Oxyfin stores its settings and logs on Linux, Windows and macOS, and how to customize video playback with mpv.conf.
---

# Files & mpv.conf

## File Locations

### Linux (Native & AppImage)

Oxyfin follows the XDG Base Directory specification:

| Data | Location |
| --- | --- |
| Settings & saved session (`config.json`) | `~/.config/oxyfin/` |
| Logs (`logs/oxyfin.log`) & token file fallback | `~/.local/share/oxyfin/` |
| Image cache & cached server responses | `~/.cache/oxyfin/` |

### Linux (Flatpak)

All directories live inside the Flatpak sandbox under:

```text
~/.var/app/io.github._0xsharkboy.Oxyfin/
```

### Windows

- **Settings & logs**: `%APPDATA%\Oxyfin\oxyfin\`
- **Cache**: `%LOCALAPPDATA%\Oxyfin\oxyfin\`
- **Access token**: Windows Credential Manager

### macOS

- **Settings & logs**: `~/Library/Application Support/org.Oxyfin.oxyfin/`
- **Cache**: `~/Library/Caches/org.Oxyfin.oxyfin/`
- **Access token**: macOS Keychain

::: tip Diagnostics
Open **Settings › Diagnostics** to inspect the image cache size, clear it, open the logs folder directly, or copy recent scrubbed logs for a bug report.
:::

## mpv Options (`mpv.conf`)

Power users can fine-tune playback by creating an `mpv.conf` file in Oxyfin's settings directory. It is loaded each time playback starts:

| System | Path |
| --- | --- |
| Linux / AppImage | `~/.config/oxyfin/mpv.conf` |
| Flatpak | `~/.var/app/io.github._0xsharkboy.Oxyfin/config/oxyfin/mpv.conf` |
| Windows | `%APPDATA%\Oxyfin\oxyfin\config\mpv.conf` |
| macOS | `~/Library/Application Support/org.Oxyfin.oxyfin/mpv.conf` |

### Behavior

- Uses standard [mpv configuration syntax](https://mpv.io/manual/stable/#configuration-files), one `option=value` per line.
- Options in `mpv.conf` override Oxyfin's defaults (such as `hwdec`, `video-sync` or `tone-mapping`).
- Video output (`vo`) and `keep-open` remain managed by Oxyfin as required for embedding.
- Without this file, Oxyfin does **not** read any standalone mpv configuration on your system. The log indicates when `mpv.conf` is loaded.

::: info Windows downscaling default
On Windows, Oxyfin sets `correct-downscaling=no` by default because decoded frames are copied back to memory and the full downscaling pass can drop frames on integrated GPUs. Add `correct-downscaling=yes` to `mpv.conf` if you want to restore it.
:::
