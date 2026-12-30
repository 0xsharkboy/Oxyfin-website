---
description: How Oxyfin is packaged for Flatpak and the AUR, and how a new release is cut and published.
---

# Packaging & Releases

## Desktop Metadata

Linux desktop files live in `data/` and are named after `oxyfin::APP_ID` (`io.github._0xsharkboy.Oxyfin`). Validate changes before committing:

```sh
nix shell nixpkgs#desktop-file-utils -c desktop-file-validate data/*.desktop
nix shell nixpkgs#appstream -c appstreamcli validate --no-net data/*.metainfo.xml
```

## Flatpak

The Flatpak manifest is in `flatpak/io.github._0xsharkboy.Oxyfin.yml` (freedesktop 26.08 runtime).

Build and install locally for your user:

```sh
nix shell nixpkgs#flatpak-builder nixpkgs#appstream -c flatpak-builder --user --install --force-clean \
  --install-deps-from=flathub --state-dir=/tmp/oxyfin-flatpak/state \
  /tmp/oxyfin-flatpak/build flatpak/io.github._0xsharkboy.Oxyfin.yml
flatpak run io.github._0xsharkboy.Oxyfin
```

After any change to `Cargo.lock`, regenerate `flatpak/cargo-sources.json` using `flatpak-cargo-generator.py` and commit both together.

## AUR (`oxyfin-git`)

`packaging/aur/oxyfin-git/` contains the `PKGBUILD` and `.SRCINFO`. After editing `PKGBUILD`, regenerate `.SRCINFO`:

```sh
cd packaging/aur/oxyfin-git && makepkg --printsrcinfo > .SRCINFO
```

## Cutting a Release

Oxyfin follows [Semantic Versioning](https://semver.org) with annotated `vX.Y.Z` tags on `main`:

1. Open a release PR that:
   - Updates `version` in `[workspace.package]` of `Cargo.toml` and refreshes `Cargo.lock`.
   - Adds the new `<release>` entry at the top of `data/io.github._0xsharkboy.Oxyfin.metainfo.xml` and validates it with `appstreamcli validate --no-net`.
   - Updates `pkgver` and `.SRCINFO` in `packaging/aur/oxyfin-git/`.
   - Regenerates `CHANGELOG.md` using `git cliff --tag vX.Y.Z -o CHANGELOG.md`.
2. Merge the PR and verify locally with `scripts/release-version.sh vX.Y.Z` and `scripts/release-notes.sh X.Y.Z`.
3. Tag and push:

```sh
git tag -a vX.Y.Z -m "Oxyfin X.Y.Z"
git push origin vX.Y.Z
```

Pushing the tag triggers `.github/workflows/ci.yml` to build, smoke-test and attach all four packages (`windows-x86_64.zip`, `macos-universal.dmg`, `linux-x86_64.flatpak`, `linux-x86_64.AppImage` + `.zsync`) and `SHA256SUMS` to the GitHub release.

## Automatic Website Sync

This website rebuilds automatically whenever a new Oxyfin release is published on GitHub (via `repository_dispatch` from Oxyfin's release job, plus a daily scheduled rebuild). Both the [Download page](/download/) and [Changelog](/changelogs/) update automatically with zero manual edits.
