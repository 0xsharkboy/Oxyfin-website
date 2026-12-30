---
description: Pick an issue, name your branch, format your commits and open a pull request that passes the Oxyfin CI checks.
---

# Workflow & Commits

## Picking an Issue

- Look for [`good first issue`](https://github.com/0xsharkboy/Oxyfin/labels/good%20first%20issue) for small, self-contained tasks or [`help wanted`](https://github.com/0xsharkboy/Oxyfin/labels/help%20wanted) for open work.
- Comment on the issue before starting so two contributors do not duplicate work. For anything larger than a bug fix, outline your approach first.
- Unchecked items in [`ROADMAP.md`](https://github.com/0xsharkboy/Oxyfin/blob/main/ROADMAP.md) are open too; start an issue or discussion before diving in.
- Translations do not require an issue first (see [Translations](/contributing/translations)).

## Git Workflow

1. Branch from an up-to-date `main` using `<type>/<short-description>` (for example `feat/quick-connect` or `fix/resume-position`).
2. Keep commits small and self-contained. Every commit must build and pass tests on its own.
3. Rebase onto `main` when it advances. Never merge `main` into your feature branch.
4. Open a pull request against `main` and complete the PR checklist. PRs are merged via **rebase and merge**, so clean up your commit history (`git rebase -i`) before merging.

Nobody pushes directly to `main`.

## Commit Message Format

Commits follow [Conventional Commits](https://www.conventionalcommits.org):

```text
<type>(<scope>): <summary>

<optional body explaining why the change is needed>
```

- **type**: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `build`, `ci`, `chore`, `revert`.
- **scope** (required): `api`, `player`, `core`, `seerr`, `ui`, `nix`, `ci`, `docs`, `deps`, `repo`, `spike`.
- **summary**: imperative mood, lowercase, no trailing period, at most 72 characters.
- **Breaking changes**: add `!` after the scope and include a `BREAKING CHANGE:` footer.
- **No em dash**: Never use the Unicode em dash character (`U+2014`) anywhere in commits or files in the repository.

## Git Hooks & CI

Local hooks in `.githooks/` mirror CI checks:

| Hook | What it checks |
| --- | --- |
| `pre-commit` | `cargo fmt --check`, no em dash in staged files |
| `commit-msg` | Conventional Commits format, valid scope, summary length, no em dash |
| `pre-push` | `cargo clippy --workspace --all-targets -- -D warnings`, `cargo test --workspace` |

### Required CI Checks

Every PR must pass:
- **Rust** (`ubuntu-latest`, `windows-latest`, `macos-15` arm64 & Intel): `cargo fmt --check`, `cargo clippy -D warnings`, `cargo test` with `libmpv`
- **Packages & Smoke tests**: Windows zip and macOS universal dmg
- **Repository hygiene & Commit messages**
- **cargo-deny**: GPL-3.0 compatible licenses and no known security advisories
- **Nix flake**: `nix flake check`

## PR Checklist

- [ ] `cargo fmt --all --check`
- [ ] `cargo clippy --workspace --all-targets -- -D warnings`
- [ ] `cargo test --workspace`
- [ ] Commits follow Conventional Commits and each builds on its own
- [ ] Public items have rustdoc (`///`) comments
- [ ] User-facing strings use `@tr(...)` and translation catalogs are updated
- [ ] `ROADMAP.md` is updated if a roadmap item was completed
