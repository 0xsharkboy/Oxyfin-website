---
description: How Oxyfin stores your Jellyfin access token, what its logs contain and which network requests it makes. No telemetry, no analytics.
---

# Privacy & Security

Oxyfin is designed to talk only to your Jellyfin server by default, with zero telemetry and zero analytics.

## Credentials

- Oxyfin stores only the **access token** issued by your Jellyfin server, never your password.
- Tokens are saved in your operating system's keyring:
  - **Linux**: Secret Service (GNOME Keyring, KWallet, etc.)
  - **Windows**: Windows Credential Manager
  - **macOS**: macOS Keychain
- If no system keyring is available on Linux, Oxyfin falls back to `tokens.json` in the data directory, readable only by your user account, and displays where it is stored in Settings.

## Logs

- The log file (`oxyfin.log`) is readable by your user only and capped at approximately 2 MB.
- Tokens, API keys and passwords are automatically scrubbed before writing.
- Using **Settings › Diagnostics › Copy logs** also replaces every server address with `<server>` so you can safely paste logs into a public bug report.

## Network Activity

- **No telemetry**: Oxyfin sends no analytics, crash reports or usage metrics.
- **Local server discovery**: Sends a broadcast on your local network only.
- **Update check (opt-in)**: In the downloadable packages (Windows zip, macOS dmg, AppImage, Flatpak), Oxyfin asks at first launch whether you want to check for updates. If enabled, it queries the GitHub API once per day for the latest release. Source builds, Nix and distribution packages do not include this feature.
- **Online subtitles**: Searched and downloaded by your Jellyfin server through its configured providers (such as OpenSubtitles); Oxyfin does not contact subtitle providers directly.
- **Discord & Seerr**: Completely opt-in. See [Integrations](/docs/integrations) for exact details on what data they send when enabled.
