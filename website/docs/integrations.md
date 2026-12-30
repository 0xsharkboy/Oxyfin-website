---
description: Connect Seerr to request movies and shows from Oxyfin, and share what you are watching with Discord Rich Presence.
---

# Integrations

Oxyfin ships with optional, opt-in integrations that stay completely dormant until you enable them in **Settings**.

## Seerr (Media Requests)

With a [Seerr](https://seerr.dev) server (formerly Jellyseerr) connected in Settings, Oxyfin adds a **Requests** tab and extends search so you can:

- Discover titles that are not yet in your Jellyfin library.
- Request movies, or request shows season by season.
- Track the status of your pending and available requests.
- Cancel requests, and delete their media when your account has permission.

### Connecting Seerr

1. Open **Settings** in Oxyfin and enter your Seerr server URL.
2. Sign in through **Quick Connect** (requires Seerr 3.4.0 or later) or with your Jellyfin password.
3. Your Jellyfin password is sent once to authenticate and is never stored; the resulting Seerr session is saved in your system keyring alongside your Jellyfin token.
4. Disconnecting from Seerr signs out and forgets the server address.

::: info Artwork & Privacy
When Seerr is connected, searches are sent to your Seerr server as well, and posters for missing titles are fetched from TMDB (`image.tmdb.org`) unless Seerr is configured to relay them.
:::

## Discord Rich Presence

Discord Rich Presence is **off by default**. When enabled in **Settings**:

- Oxyfin displays the title you are watching and your playback progress through your local Discord desktop app.
- An optional button linking to the Oxyfin page can be toggled on or off in Settings.
- For the poster thumbnail, Oxyfin looks up the public poster on TMDB using the movie or series TMDB ID, and Discord displays that TMDB image.
- Oxyfin **never** sends your Jellyfin server address, internal item IDs or username to Discord or TMDB.
