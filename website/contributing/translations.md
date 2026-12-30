---
description: Translate Oxyfin into your language by updating an existing gettext catalog or adding a new one.
---

# Translations

Oxyfin bundles gettext catalogs from `crates/oxyfin/po/<lang>/LC_MESSAGES/oxyfin.po` directly into the binary. Any standard PO editor (Poedit, Lokalize, Weblate or a text editor) can edit them.

## Updating Existing Translations

Whenever a user-facing `@tr(...)` string changes in `crates/oxyfin/ui/`:

1. Regenerate the template catalog `oxyfin.pot` (`slint-tr-extractor` is included in `nix develop`):

```sh
find crates/oxyfin/ui -name "*.slint" | sort | xargs slint-tr-extractor --package-name oxyfin -o crates/oxyfin/po/oxyfin.pot
```

2. Merge updates into each language catalog with `msgmerge` (from `gettext`):

```sh
msgmerge --update crates/oxyfin/po/<lang>/LC_MESSAGES/oxyfin.po crates/oxyfin/po/oxyfin.pot
```

3. Translate all new and `fuzzy` entries, then remove the `fuzzy` flag (Slint ignores fuzzy entries).
4. Run `cargo test -p oxyfin` to verify the `po_complete` tests pass.

## Adding a New Language

1. Copy `crates/oxyfin/po/oxyfin.pot` to `crates/oxyfin/po/<lang>/LC_MESSAGES/oxyfin.po` (where `<lang>` is the two-letter ISO code, e.g. `de`, `es`, `ja`).
2. Set the `Language` and `Plural-Forms` headers in the PO file.
3. Translate every entry:
   - Keep **Oxyfin**, **Jellyfin** and **Quick Connect** untranslated.
   - Preserve `{}` and `{n}` placeholders exactly as written.
4. Add a completeness test mirroring the existing French `po_complete` test so CI ensures the new translation never drifts.
5. Open a pull request (no issue needed beforehand).
