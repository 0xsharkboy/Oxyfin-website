---
title: Install Oxyfin, a Jellyfin client for Linux, Windows and macOS
titleTemplate: false
description: Install Oxyfin, a native Jellyfin client, on Linux (Flatpak, AppImage, Nix), Windows or macOS, and verify your download.
---

# Installation

Every release on the [Download page](/download/) (and on [GitHub Releases](https://github.com/0xsharkboy/Oxyfin/releases)) ships a package for each desktop platform along with a `SHA256SUMS` file.

## Official Packages

| System | Package | Quick install |
| --- | --- | --- |
| **Windows** 10+ (64-bit) | `oxyfin-VERSION-windows-x86_64.zip` | Extract the folder and run `oxyfin.exe`, keeping `libmpv-2.dll` next to it. |
| **macOS** 11+ (Universal) | `oxyfin-VERSION-macos-universal.dmg` | Open the disk image and drag **Oxyfin** to Applications. |
| **Linux** (Flatpak) | `oxyfin-VERSION-linux-x86_64.flatpak` | `flatpak install --user oxyfin-*.flatpak` |
| **Linux** (AppImage) | `oxyfin-VERSION-linux-x86_64.AppImage` | `chmod +x oxyfin-*.AppImage && ./oxyfin-*.AppImage` |

::: info Note about `.zsync` files
The `.zsync` file attached to each release is used by AppImage update tools; you do not need to download it manually.
:::

### Windows

The Windows build is not signed with an Authenticode certificate. If Windows SmartScreen warns you on launch, choose **More info**, then **Run anyway**.

### macOS

The macOS app is signed ad hoc but not notarized, so Gatekeeper blocks the first launch:

1. Right-click (or Control-click) **Oxyfin** in Applications and choose **Open**.
2. Click **Open** again in the confirmation dialog.
3. If no Open button appears, go to **System Settings › Privacy & Security** and click **Open Anyway**.

This is only required once per installed version.

### Linux (Flatpak)

The Flatpak bundle requires [Flatpak](https://flatpak.org/setup/). The first install also downloads the freedesktop runtime from Flathub.

```sh
flatpak install --user oxyfin-*.flatpak
flatpak run io.github._0xsharkboy.Oxyfin
```

The standalone bundle does not update itself yet; install the new bundle when a release comes out.

### Linux (AppImage)

The AppImage runs on distributions with glibc 2.35 or later (Ubuntu 22.04, Debian 12, Fedora 36 and newer) and uses your system's graphics, sound and keyboard libraries (Mesa or NVIDIA, PulseAudio or PipeWire's PulseAudio service, D-Bus, fontconfig and xkbcommon).

- It mounts itself with FUSE. If FUSE is unavailable, run it with `--appimage-extract-and-run`.
- It does not add itself to the applications menu automatically; tools like **Gear Lever** or **AppImageLauncher** can integrate it for you.
- It embeds zsync update metadata so **AppImageUpdate**, `appimageupdatetool` and **Gear Lever** can delta-update directly from the latest stable GitHub release.

## Checking a download

Because packages are unsigned, your browser or SmartScreen may hold the download until you choose to keep it. Verify the file against `SHA256SUMS` from the same release:

::: code-group
```sh [Linux]
sha256sum -c SHA256SUMS --ignore-missing
```
```sh [macOS]
shasum -a 256 -c SHA256SUMS --ignore-missing
```
```powershell [Windows (PowerShell)]
Get-FileHash oxyfin-*-windows-x86_64.zip -Algorithm SHA256
```
:::

## Other ways to install

### Nix (Linux)

Run Oxyfin directly from the flake without cloning the repository:

```sh
nix run github:0xsharkboy/Oxyfin          # latest main
nix run github:0xsharkboy/Oxyfin/v1.3.0   # pinned to a release
```

### Arch Linux (AUR)

Coming soon. The `oxyfin-git` PKGBUILD is already in `packaging/aur/oxyfin-git/` in the repository and can be built locally with `makepkg -si`.

### Flathub

Not published yet. The manifest in `flatpak/` builds the same app as the official bundle, and `packaging/flathub/` holds the Flathub submission manifest.

### Unreleased CI builds

Every run of the [CI workflow](https://github.com/0xsharkboy/Oxyfin/actions/workflows/ci.yml) on `main` builds all four packages and attaches them under **Artifacts** (requires a GitHub account).

### From source

You need the stable Rust toolchain (edition 2024, via [rustup](https://rustup.rs)), `pkg-config`, a C compiler and libmpv. On Debian or Ubuntu:

```sh
sudo apt install build-essential pkg-config libmpv-dev libfontconfig-dev libxkbcommon-dev libdbus-1-dev
cargo build --release -p oxyfin
./target/release/oxyfin
```

For Windows, macOS and the Nix dev shell, see the [Developer Getting Started guide](/contributing/getting-started).
