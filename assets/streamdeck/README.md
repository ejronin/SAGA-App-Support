# Werkform Stream Deck asset library

Visual review candidates; not an inventory of implemented SDK actions. Read [the governing chapter](../../brand/streamdeck.md).

- `glyphs/`: transparent white action-list SVG masters (40 px viewport; scale to 20 px as needed).
- `keys/`: 144 × 144 SVG key masters for supported candidate action/state combinations. SDK scales these to all three Stream Deck models. No device-specific duplicate sources.
- `proofs/`: native-size composite previews (96/112/120 px tiles) and 200 px dial strip samples.
- `dials/`: reusable background and illustrative 200 × 100 feedback examples. Static example text is not live feedback.
- `motion/`: eight distinct SVG frames per processing sequence. Frame durations and stop rules are in inventory.json. Runtime swaps static frames; no infinite animated idle images.
- `inventory.json`: stable design IDs, valid state mappings, source paths, device targets and motion timing. UUIDs intentionally null pending engineering mapping.

Do not paste example values into runtime feedback. Do not label unsupported actions as available. Use actual host events, preserve user overrides, and qualify SVG rendering, clipping, title placement, animation cadence and physical hardware readability. If SVG rendering is unavailable, rasterize masters at the target native size or the 72/144 SDK asset sizes as appropriate. Separate native binary states from runtime operational conditions. Corsair Galleon layout bounds and key resolution remain open; reuse vector masters once verified.
