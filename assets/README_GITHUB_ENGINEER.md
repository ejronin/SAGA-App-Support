# SAGA brand assets

The [SAGA brand guidelines](../brand/index.md), edition 2.0, governs these files. The SVG files are the masters. The earlier Werkform artwork is retired and stays in Git history.

| Asset | Use |
| --- | --- |
| `saga-logo.svg` | Wordmark for dark surfaces |
| `saga-logo-light.svg`, `saga-wordmark.svg` | Wordmark for light surfaces |
| `saga-logo-mono-*.svg`, `saga-symbol-mono-*.svg` | One-color reproduction |
| `saga-symbol*.svg` | The S mark without the other letters |
| `saga-micro.svg`, `favicon.svg` | Website icon, with wider joints for small sizes |
| `saga-for-*.svg`, `saga-for-*-light.svg` | Compatibility lockups for dark and light surfaces. Not separate trademarks or release announcements |
| `app-icon/` | Assembly symbol for app listings and the Fusion toolbar |
| `icons/` | The 25 two-part icons |
| `fonts/` | Atkinson Hyperlegible Next and Mono, SIL Open Font License |
| `brand-palette-2.json` | Color values, edition 2.0 |
| `brand-palette.json` | Edition 1 values. Keep unchanged: the registered Stream Deck artwork record lists this file's digest |
| `site.css`, `saga.js` | Website styles and script |
| `fold.js` | Home page scroll assembly, from the S to the app symbol |

## App icon

`app-icon/saga-app-icon.svg` is the framed listing icon, with PNG exports at 120, 240 and 512 pixels. `app-icon/toolbar/` holds unframed 16 and 32 pixel versions for light and dark toolbars. Rename them to match the command's resource folder when they go into an application package.

The icon was designed from Autodesk's published guidance. Autodesk has not reviewed or approved it. No application package has been changed.

## Rules

Keep the geometry and joints as drawn. Don't rebuild the wordmark with a font. Magenta marks only what is new or active. Status colors always come with a symbol or a word. Third-party names identify compatibility only, and their logos need permission. Keep host-interface screenshots authentic.

The files in `streamdeck/` were drawn under edition 1. Their state meanings and action mappings still apply, and the drawings change only when the plugin adopts edition 2. Do not present sample control states as supported features.
