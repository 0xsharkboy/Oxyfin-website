# Oxyfin Website

Official website, downloads, changelog and documentation for [Oxyfin](https://github.com/0xsharkboy/Oxyfin), built with [VitePress](https://vitepress.dev) and [Bun](https://bun.sh).

## Local Development

```sh
bun install
bun run dev
```

Check the types, Vue components included:

```sh
bun run typecheck
```

Build and preview the static production site:

```sh
bun run build
bun run preview
```

## Hosting on Vercel (`oxyfin.0xsharkboy.dev`)

`vercel.json` is preconfigured for Bun and VitePress (`website/.vitepress/dist`).

1. Import this repository in Vercel.
2. In **Project Settings > Domains**, add `oxyfin.0xsharkboy.dev` and configure the DNS record Vercel provides (typically a `CNAME` pointing to `cname.vercel-dns.com`).
3. *(Optional)* In **Project Settings > Environment Variables**, add a read-only `GITHUB_TOKEN` if you want higher GitHub API rate limits during builds.

## Automatic Updates on New Releases

At build time, the loaders in `website/.vitepress/data/` fetch releases from `0xsharkboy/Oxyfin` to populate `/download/` (with OS detection, direct package links and `SHA256SUMS`) and `/changelogs/`.

If GitHub cannot be reached, a build on Vercel or in CI fails, so the last good deployment stays online. A local build only prints a warning and goes on without the releases.

To automatically rebuild the Vercel site whenever a new Oxyfin release is published:

1. In Vercel, open **Project Settings > Git > Deploy Hooks**, create a hook for `main` (e.g. `oxyfin-release`), and copy its URL.
2. Add it as a GitHub Actions secret named `VERCEL_DEPLOY_HOOK_URL` in this repository (used by `.github/workflows/deploy.yml` on daily schedule and `repository_dispatch`), **or** call the Deploy Hook directly from `0xsharkboy/Oxyfin`'s `.github/workflows/ci.yml` at the end of the `release` job:

```yaml
- name: Trigger website rebuild on Vercel
  if: env.VERCEL_DEPLOY_HOOK_URL != ''
  env:
    VERCEL_DEPLOY_HOOK_URL: ${{ secrets.VERCEL_DEPLOY_HOOK_URL }}
  run: curl -fsSL -X POST "$VERCEL_DEPLOY_HOOK_URL"
```

That single `curl` call to the Vercel Deploy Hook rebuilds and redeploys `oxyfin.0xsharkboy.dev` automatically on every new Oxyfin release, with zero GitHub PAT required.
