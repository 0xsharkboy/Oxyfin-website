---
description: How the Oxyfin Cargo workspace is organized, from the Jellyfin API client and libmpv player to the Slint interface.
---

# Architecture

Oxyfin is organized as a Cargo workspace with clear boundaries between HTTP, media playback, core logic, UI and optional integrations.

## Workspace Layout

| Path | Responsibility |
| --- | --- |
| `crates/oxyfin-api` | Typed Jellyfin HTTP client. Zero UI code. |
| `crates/oxyfin-player` | Safe `libmpv` wrapper, OpenGL video rendering and Windows / macOS media controls. **The only crate allowed to use `unsafe`.** |
| `crates/oxyfin-core` | Application logic: session management, use cases, progress sync and caching. |
| `crates/oxyfin` | Desktop binary: Slint UI (`ui/`), Rust glue (`src/`), gettext translations (`po/`) and UI flow tests (`tests/`). |
| `integrations/` | Optional third-party service crates behind Cargo features (e.g. `integrations/seerr`). |
| `data/` | Linux desktop entry, scalable icon, AppStream metainfo and screenshots. |
| `flatpak/`, `packaging/` | Flatpak manifest, AUR package, Windows, macOS and AppImage packaging scripts. |
| `scripts/` | Disposable Jellyfin test/demo servers, headless app runner and release helpers. |
| `.github/` | CI workflow, composite actions, issue and PR templates. |
| `vendor/glutin-winit` | Patched copy of `glutin-winit` that prefers EGL over GLX on X11 for direct VAAPI. |

::: info Layering rule
The UI never talks directly to HTTP or `mpv`. All data and commands flow through `oxyfin-core` (or through a dedicated integration crate).
:::

## Design System

The Slint UI follows the reference design tokens defined in `crates/oxyfin/ui/theme.slint`:

- **Colors, spacing and radii** always come from the `Theme` global, never from hardcoded literals.
- **Every user-facing string** goes through Slint translations (`@tr(...)`).
- Core dark palette: `#0b0d12` (`bg-base`), `#181c25` (`bg-elevated`), `#1f2430` (`bg-hover`), `#2b3242` (`border-default`) and `#4cc9f0` (`accent`).

## Adding an Integration

Integrations are compiled in behind Cargo features, and the app must build and work identically without them. Follow the pattern established by `integrations/seerr`:

1. Create `integrations/<name>` with a typed HTTP client, `thiserror` errors and tests against a simulated server. It must not know about the UI and may only depend on `oxyfin-api` from the workspace (`oxyfin-api`, `oxyfin-core` and `oxyfin-player` never depend on integrations).
2. Add a Cargo feature in `crates/oxyfin` that enables the crate.
3. Implement `src/integrations/<name>/` (controller hooks) and `src/integrations/<name>_off.rs` (no-op stubs). Only `src/integrations/mod.rs` selects between them.
4. Provide `ui/integrations/<name>/lib.slint` and a matching no-op `ui/integrations/<name>_off/lib.slint`, mapped via `@<name>` in `build.rs`.
5. Store integration URLs and secrets via `SessionManager`, bound to the Jellyfin account.

CI compiles and tests Oxyfin both with and without integrations enabled.
