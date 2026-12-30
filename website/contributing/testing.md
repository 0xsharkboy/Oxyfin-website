---
description: Code standards for Oxyfin, and how to run its unit, integration and UI tests against a disposable Jellyfin server.
---

# Code Standards & Testing

## Code Standards

- **Formatting & Lints**: `rustfmt` clean and zero `clippy` warnings (`-D warnings`).
- **Error Handling**: No `unwrap()` or `expect()` outside tests. Library crates (`oxyfin-api`, `oxyfin-player`, `oxyfin-core`, integrations) return typed errors via `thiserror`; only the `oxyfin` binary uses `anyhow`.
- **Logging**: Use the `log` facade; no `println!` outside the binary entry point.
- **Safety**: `unsafe` is forbidden across the workspace except in `oxyfin-player` (wrapping `libmpv` and OS media APIs), where every `unsafe` block requires a `// SAFETY:` comment.
- **Documentation**: Every public item requires rustdoc (`///`) and every crate/module starts with `//!` (`missing_docs` is enforced). Keep inline `//` comments brief and focused on *why*, not *what*.
- **Dependencies**: Prefer the standard library and existing crates. Any new dependency must be justified in the commit body and pass `cargo deny check` (GPL-3.0 compatible, no security advisories).

## Unit & Integration Tests

- Unit tests live beside the code they test (`#[cfg(test)] mod tests`).
- `oxyfin-api` is tested against a mock HTTP server in CI.
- New features must include tests; bug fixes must include a regression test that fails without the fix.
- To test the opt-in `update-check` feature:

```sh
cargo test -p oxyfin --features update-check
cargo clippy -p oxyfin --all-targets --features update-check -- -D warnings
```

## Testing Against a Real Jellyfin Server

`scripts/jellyfin-test-server.sh` spins up a disposable Jellyfin instance in Docker with generated media (requires Docker, `ffmpeg`, `curl` and `jq`). Supported tags include `10.10.7`, `10.11.11` and `12.4`:

```sh
eval "$(scripts/jellyfin-test-server.sh up 12.4)"
```

Run the opt-in live test suites:

```sh
# Read-only tests
cargo test -p oxyfin-api --test live_read -- --ignored

# Write tests (disposable Docker server ONLY)
cargo test -p oxyfin-api --test live_write -- --ignored --test-threads=1
```

Stop and remove the container when done:

```sh
scripts/jellyfin-test-server.sh down
```

::: warning Never run `live_write` against a personal server
`live_write` modifies watch history, favorites and resume positions. It refuses to run unless `OXYFIN_TEST_DISPOSABLE=1` is set by the script.
:::

## Demo Server for Screenshots

`scripts/jellyfin-demo-server.sh` launches a disposable Jellyfin server ("Oxyfin Demo" on port `18097`, credentials `demo`/`demo`) populated with TMDB metadata and placeholder media for screenshots:

```sh
eval "$(scripts/jellyfin-demo-server.sh up)"
scripts/jellyfin-demo-server.sh down
```

## Headless App & UI Inspection

`scripts/headless-app.sh` builds and runs Oxyfin without a display using Slint's embedded MCP server and software renderer, with throwaway config/cache directories:

```sh
scripts/headless-app.sh --size 900x700 --scale 2 --lang fr &
scripts/mcp-call.sh take_screenshot '{"windowHandle":{"index":"1","generation":"1"}}' /tmp/shot.png
```

`scripts/mcp-call.sh` can inspect the accessibility tree (`get_element_tree`), find controls (`--find LABEL [ROLE]`), click elements and capture screenshots directly from the shell.
