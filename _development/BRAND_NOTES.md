# Brand notes, edition 2.0

Internal background for the public [brand guidelines](../brand/index.md). This file is not published on the site.

## Idea

One New Part. Every build tells a story, and SAGA tells it one step at a time. The S is completed by its last piece, which stays magenta because it is the one new part. Tagline: Every build tells a story. It appears once per page, in the footer, and not on help pages.

## App icon status

The icon was checked by us against Autodesk's publisher icon guidelines and desktop submission guide: pictorial, framed, legible from 120 down to 16 pixels, no app or company name. Autodesk has not reviewed or approved it. Listing file: 120 x 120 pixels, 32-bit PNG with alpha, 3 px corners. At 16 pixels the tongue and pocket are left out so the gap stays clear.

## Carrying the identity into the applications

The applications and the manuals they produce have not changed in this edition. Each host's own conventions win wherever they apply.

| | Fusion | Blender | Stream Deck |
| --- | --- | --- | --- |
| Typeface | Atkinson, packed with the HTML palette | Blender's own in panels, Atkinson in viewport captions | Atkinson drawn into key and touch-strip artwork |
| Magenta | Current step and one main action per tab | The new part in the viewport, tint in panel icons | A mode that's on, and the current step |
| Icons | Light and dark versions | Custom panel icons, with labels | Plain white in lists, two-part on keys |
| Sequence | Tabs and step list | Viewport caption, with a native list in the panel | Touch strip |
| Motion | Inside the palette, never in the model view | Viewport artwork only, panels stay still | Short frame sequences for real events, at most 10 updates a second |
| Left native | Window, docking, Close button, selection color | Theme, font, selection color, undo | Form controls, alert and OK signals |

A control may only show success after the host application confirms it. State meanings and action mappings for Stream Deck are in `brand/streamdeck.md` and `brand/streamdeck-registered.md`, which still show edition 1 drawings. Their action mappings and platform rules still apply.

## Website motion

On the home page only, the S folds into the app symbol as the visitor scrolls, and unfolds on the way back (`assets/fold.js`). The section is at most one screen tall and is not pinned. With reduced motion, or without the script, it shows the finished symbol.

## Future product copy and comparison
'Why SAGA?' explains value of one-time purchase, local authoring, maintained compatibility and accountable support; substantial yearly subscription costs can exclude makers, and personal free utilities may lose maintenance. Do not name or disparage competitors here or presume abandonment. Separate version-pinned, named capability comparison may highlight both SAGA advantages and competitor wins, actual cost, dependencies and resource requirements. Use D15 and COMPETITIVE_ASSESSMENT; compare shipped features only, update as products change. No live copy update or future feature promise without qualification and owner review. Carry edition 2.0 to future host-native app designs after engineering parity; do not replace existing manual design before separate review.

## Files

SVG files are the source. Export PNGs only where a target needs them, at the exact size.

## Influences

LEGO building instructions, Bartosz Ciechanowski's interactive explanations, Experimental Jetset's identity for the Whitney Museum, and Applied Design's work with the Braille Institute. They informed the approach and have no connection with SAGA.

## Revisions

- 2.0, January 2027: One New Part replaces the Werkform identity.
- 1.0 and 1.1, December 2026: Werkform, kept in the repository history.
