# Oxyfin Website

Official website, download hub, changelogs and documentation for [Oxyfin](https://github.com/0xsharkboy/Oxyfin), built with [VitePress](https://vitepress.dev) and [Bun](https://bun.sh).

## Local Development

```sh
bun install
bun run dev
```

Build and preview the static production site:

```sh
bun run build
bun run preview
```

## Hosting on GitHub Pages (`oxyfin.0xsharkboy.dev`)

1. In this repository's GitHub settings, open **Settings > Pages** and set **Source** to **GitHub Actions**.
2. Add a DNS `CNAME` record for `oxyfin.0xsharkboy.dev` pointing to `0xsharkboy.github.io`.
3. `website/public/CNAME` is already configured with `oxyfin.0xsharkboy.dev`, so GitHub Pages automatically enables HTTPS.

## Automatic Updates on New Releases

At build time, `website/.vitepress/data/releases.data.ts` fetches releases from `0xsharkboy/Oxyfin` to populate `/download/` (with OS detection, direct package links and `SHA256SUMS`) and `/changelogs/`.

The `.github/workflows/deploy.yml` workflow rebuilds automatically:
- On every push to `main`.
- Every day at `06:00 UTC` via `schedule`.
- Instantly when triggered by a `repository_dispatch` event of type `oxyfin-release`.

To trigger an instant website rebuild right after Oxyfin publishes a release, add this step at the end of the `release` job in `0xsharkboy/Oxyfin`'s `.github/workflows/ci.yml` (using a fine-grained PAT `WEBSITE_DISPATCH_TOKEN` with `Contents: Write` on `oxyfin-website`):

```yaml
- name: Trigger website rebuild
  if: env.WEBSITE_DISPATCH_TOKEN != ''
  env:
    WEBSITE_DISPATCH_TOKEN: ${{ secrets.WEBSITE_DISPATCH_TOKEN }}
  run: |
    curl -fsSL -X POST \
      -H "Accept: application/vnd.github+json" \
      -H "Authorization: Bearer $WEBSITE_DISPATCH_TOKEN" \
      https://api.github.com/repos/0xsharkboy/oxyfin-website/dispatches \
      -d '{"event_type":"oxyfin-release"}'
```
