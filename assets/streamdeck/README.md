# Werkform Stream Deck asset library

Read the [governing visual standards](../../brand/streamdeck.md) and [registered-action supplement](../../brand/streamdeck-registered.md).

**Finalized design masters:** SAGA Workspace (`com.ejronin.saga-poc.open`) and SAGA Connection (`com.ejronin.saga-poc.status`), reconciled against engineering handoff 1.0. These are not runtime-qualified. The other 28 action families, their key faces/motion and all dial examples remain provisional. No encoder action is registered.

- [registered-action-assets.json](registered-action-assets.json): authoritative artwork paths, state predicates, variants, UUIDs, connection pulse timing, export mapping and hardware qualification status.
- [registered-raster-exports.zip](registered-raster-exports.zip): 72/144 key exports, 96/112/120 native proofs, 20/40 transparent list exports and proof sheets.
- `keys/toggle-saga-*.svg`, `keys/connection-*.svg`: finalized registered static faces.
- `glyphs/toggle-saga.svg`, `glyphs/connection.svg`: transparent white action-list icons.
- `motion/toggle-saga-connecting/`, `motion/connection-connecting/`: six 200 ms frames, actual bounded discovery only.
- `micro/`: 72 px Workspace key and pulse variants using canonical micro-mark.
- `proofs/registered-*`: digital proof sheets.
- [state-matrix.json](state-matrix.json): eight categories, two reconciled rows and 28 provisional rows.
- [inventory.json](inventory.json): mixed inventory; only the two UUID-bearing registered families have finalized artwork.

Never use unregistered candidate art as a feature claim. Do not assign new UUIDs, fabricate state, apply command feedback to a read-only indicator, or invent dial values/capabilities. Preserve existing assignments and user overrides. Qualify conditional states against typed authoritative outcomes, test hardware and customization before release. No plugin source is maintained here.

## Discovery ambiguity supplement (review)

The accepted baseline remains `8d1b84d44eab77ce0e0489421644a92aa0210cd0`. [CHECK CONNECTION raster delta](registered-check-connection-raster-delta.zip) contains ten additional PNGs only; retain the original raster archive. The two additional SVG masters and Workspace micro variant use the existing amber Attention grammar. See [registered-action supplement](../../brand/streamdeck-registered.md). Owner visual approval and SDK qualification remain pending.
