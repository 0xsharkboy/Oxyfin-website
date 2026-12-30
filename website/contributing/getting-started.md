---
description: Set up a development environment for Oxyfin on Linux, Windows or macOS, and build the Jellyfin client from source.
---

# Developer Getting Started

Contributions are welcome, from bug reports and translations to new features and packaging fixes.

::: info Language policy
Everything in the Oxyfin repository is written in **English**: code, identifiers, comments, documentation, commit messages, branch names, pull requests and issues.
:::

## Quick start

1. [Fork](https://github.com/0xsharkboy/Oxyfin/fork) the repository and clone your fork.
2. Set up the Rust toolchain and `libmpv` using Nix or your system packages (below).
3. Run the app:

```sh
cargo run -p oxyfin
```

You need a Jellyfin server to sign in to: either your own or the disposable Docker server documented in [Code Standards & Testing](/contributing/testing#testing-against-a-real-jellyfin-server).

4. Run the local CI checks:

```sh
cargo fmt --all
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

::: tip Working without libmpv
`cargo build --no-default-features` compiles Oxyfin without `libmpv` or optional integrations on any OS (with playback disabled). This is enough to work on the UI or API client without setting up `libmpv`.
:::

## Environment Setup

### Linux with Nix (Recommended)

```sh
nix develop
```

The Nix dev shell provides the exact Rust toolchain, `libmpv`, every required system library, and activates the repository's git hooks automatically.

`nix build` builds the flake's default package (`result/bin/oxyfin` and `result/share/`).

### Linux without Nix

Install stable Rust with `rustfmt` and `clippy` via [rustup](https://rustup.rs), `pkg-config`, a C compiler, and the development headers for `libmpv`, `fontconfig`, `xkbcommon` and D-Bus.

On Debian / Ubuntu:

```sh
sudo apt install build-essential pkg-config libmpv-dev libfontconfig-dev libxkbcommon-dev libdbus-1-dev
```

Activate the repository git hooks once:

```sh
git config core.hooksPath .githooks
```

### Windows

Install [rustup](https://rustup.rs) (with Visual Studio C++ build tools) and [7-Zip](https://www.7-zip.org), then fetch the pinned `libmpv` build used by CI in PowerShell:

```powershell
./packaging/windows/fetch-mpv.ps1 -Destination C:\mpv
$env:LIB = "C:\mpv;$env:LIB"   # mpv.lib for the MSVC linker
$env:PATH = "C:\mpv;$env:PATH" # libmpv-2.dll at runtime
cargo run -p oxyfin
```

Set `LIB` and `PATH` again in each new PowerShell session.

### macOS

Install Xcode Command Line Tools (`xcode-select --install`) and [rustup](https://rustup.rs). The quickest way to get `libmpv` is via [Homebrew](https://brew.sh):

```sh
brew install mpv
export LIBRARY_PATH="$(brew --prefix)/lib"
cargo run -p oxyfin
```

To reproduce the exact pinned `libmpv` build used in CI and the universal `.dmg` (targeting macOS 11+), build it with `packaging/macos/build-libmpv.sh` (requires `meson`, `ninja`, `nasm` and `pkgconf`):

```sh
MACOSX_DEPLOYMENT_TARGET=11.0 packaging/macos/build-libmpv.sh ~/oxyfin-libmpv
```

See the `rust` job in `.github/workflows/ci.yml` for how CI sets its install name and links against it.
