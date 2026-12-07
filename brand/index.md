---
layout: page
title: SAGA Werkform — Brand Book
permalink: /brand/
---

<p class="brand-mark"><img src="{{ '/assets/saga-logo.svg' | relative_url }}" alt="SAGA" width="510" height="150"></p>

**Edition 1.0 · Werkform R2 · Identity approved, December 2026**

Every build tells a story.

This is the maintained brand standard for SAGA. The approved identity and colors govern new collateral. Device controls, print production and application-package exports require their own qualification before release.

## I. Identity

SAGA originally stands for **Shawn’s Assembly Guide Authoring**. The public product descriptor is **Assembly Guide Authoring**. The open book represents knowledge, its pages the steps in a build, and their sequence the story of making something.

SAGA is precise, practical, disciplined and approachable. Use “Every build tells a story” for brand positioning and “From model to manual” when immediate functional explanation is useful.

### Design lineage

The Weimar Bauhaus provides a foundation in form, material and color relationships; the later Bauhaus informs systematic typography and publishing. Johannes Itten’s contrast studies, Paul Klee’s form and movement studies, Herbert Bayer’s geometric typography and László Moholy-Nagy’s integration of text and image inform the approach. Josef Albers’ later color studies emphasize perception in context. The later industrial-modernist tradition of Otl Aicher and Dieter Rams informs legible pictograms and restrained controls.

These are historical influences, not claims that the designers prescribed SAGA’s specific geometry, colors or state conventions. Reference works: Getty Research Institute, *Bauhaus: Building the New Artist*; Bauhaus Kooperation, *Three Preliminary Courses*; Letterform Archive, *Bauhaus Typography at 100*; Josef Albers, *Interaction of Color*; SFMOMA, *Otl Aicher: München 1972*; Vitsœ, *Ten Principles for Good Design*.

## II. Form and typography

<p class="brand-mark"><img src="{{ '/assets/saga-symbol.svg' | relative_url }}" alt="Werkform open book symbol" width="168" height="164"></p>

The book is constructed as mirrored geometric page layers. The 30° page diagonals and the complementary 60° outer diagonals of the A characters connect the mark to the custom lettering. Repeated page modules communicate order; their assembly creates the book.

| Construction feature | Specification |
| --- | --- |
| Symbol geometry width | 152 units |
| Spine gap | 8 units |
| Upper page thickness | 16 units |
| Main page thickness | 58 units |
| Primary page slope | 30° |
| Primary wordmark | Custom outlines, never retyped |
| Primary mark | Flat color, no gradient |
| Micro-mark | Independent simplified two-tier geometry |

### Master artwork

| Asset | Application |
| --- | --- |
| [Dark lockup](../assets/saga-logo.svg) | Dark backgrounds |
| [Light lockup](../assets/saga-logo-light.svg) | Light backgrounds |
| [Dark-surface monochrome](../assets/saga-logo-mono-dark.svg) | One-color reproduction on dark |
| [Light-surface monochrome](../assets/saga-logo-mono-light.svg) | One-color reproduction on light |
| [Book symbol](../assets/saga-symbol.svg) | Application and brand identity |
| [Micro-mark](../assets/saga-micro.svg) | Small surfaces and favicon |
| [Wordmark outlines](../assets/saga-wordmark.svg) | Custom lettering source |

Use the supplied aspect ratio. As an initial production rule, preserve a clear zone at least one 16-unit page thickness around the visible mark, scaled with the artwork. Do not crop, stretch, rotate, outline, add gradients, alter page spacing or place on busy backgrounds. Where the full mark is illegible, switch to the symbol or micro-mark rather than squeezing the lettering. Qualify actual exports at 16, 24, 32, 48, 64, 96, 128, 256, 512 and 1024 px as appropriate. Minimum printed dimensions are pending physical proof.

Typography for the website uses the system UI sans-serif stack; the logo is vector artwork. Candidate typography for future collateral: Manrope display, Inter body/UI, IBM Plex Mono technical values. These families remain subject to specimen and licensing review; do not treat a proposed font as an approved wordmark replacement. Use hierarchy, sentence case, readable line lengths and tabular numerals for live measurements.

## III. Color

| Token | sRGB | Role |
| --- | --- | --- |
| Carbon | #171C22 | Primary dark background |
| Gunmetal | #222A32 | Secondary surface |
| Technical Paper | #F2EFE7 | Light surface and primary dark-theme text |
| Instrument Blue | #3D79B5 | Structural graphics |
| Precision Cyan | #74C5CD | Interaction and active emphasis |
| Alloy | #A7B3BD | Secondary information |
| Ink | #20364E | Light-theme lettering |
| Print Blue | #245789 | Light-surface symbol |
| Print Teal | #246B73 | Light-surface accent |
| Confirmed | #70D3A0 | Confirmed success |
| Attention | #E6B45C | Warning or attention |
| Failure | #FF8383 | Failure |

Machine-readable values: [brand-palette.json](../assets/brand-palette.json). The website also uses #46535F as a supporting divider token.

Cool blue and cyan communicate structure and active emphasis against a restrained neutral field. Warm paper provides editorial contrast. Green, amber and red are operational signals, not ornamental platform colors. Use color with words, shapes or other redundant cues. On light surfaces use the light master, not the dark master inverted arbitrarily.

Digital contrast design targets: at least 4.5:1 for ordinary text and 3:1 for necessary graphical distinctions where WCAG 2.2 applies. Instrument Blue is not a normal-size text color on Carbon. Verify pairings in their actual contexts. Print CMYK conversion, spot-color equivalents and display brightness are output-specific and require proofing; the sRGB values are the current source of truth.

## IV. Composition and editorial design

Use alignment, white space and sequence to support reading, not decoration. Keep headings, body text, tables, captions and instructional figures clearly differentiated.

Initial layout rules for new work: use a 4/8-unit spacing rhythm; prefer 16–24 px internal card spacing, a readable 60–78 character body measure and a consistent baseline. The current responsive site retains its existing content hierarchy and navigation. Avoid decorative shadows or gradients on logos. Use neutral surfaces, strong text and selective interaction accents. Keep authentic instructional screenshots intact and do not impose SAGA branding on customer-authored manuals.

Illustrations should show the relevant part, its context, direction of movement and assembly result. Keep annotation line weights, arrow styles, leader spacing and numbering consistent. Captions should state the action or outcome rather than repeat decorative titles.

## V. Interaction and Stream Deck

**[Detailed Stream Deck visual standards, action atlas, complete state matrix, motion frames and hardware proofs](streamdeck.md)**

The linked chapter governs eight state categories and action-specific applicability. **[Registered action artwork and engineering mappings](streamdeck-registered.md)** covers the two reconciled Keypad families: SAGA Workspace and SAGA Connection. Green is the approved connection border for both connected idle states; red indicates Offline, amber pulses only during actual connection establishment. These transport cues are separate from semantic Active/Processing colors. Corsair hardware remains a qualification target.

The visual grammar prioritizes recognition, meaning, consistency and then brand expression. Use familiar pictograms for camera, folder, save, arrows and other conventional actions; use literal object/context illustrations for specialized isolate, ghost and highlight functions. Include short labels where needed. Do not force all operational glyphs to resemble the brand symbol.

| State | Display rule |
| --- | --- |
| Ready | Neutral surface, recognizable action |
| Active | Cyan emphasis and explicit active indication |
| Processing | Real progress or restrained indeterminate motion |
| Confirmed | Green plus confirmation symbol or label |
| Attention | Amber plus warning or instruction |
| Failed | Red plus failure indication |
| Disabled | Reduced emphasis and unavailable cue |
| Offline | Static offline indication |

Native binary state, runtime-driven operational state and contextual values are separate layers. The host application must confirm success and state wherever the integration exposes it. Do not represent an unconfirmed button press as a successful operation. Motion must be event-driven, useful and interruptible. No idle animation. Candidate timing: press acknowledgement 80–120 ms; mode transition 150–220 ms; confirmation hold 600–1000 ms. These are design targets, not measured SDK performance.

| Device | Candidate native key proof | Dial feedback |
| --- | --- | --- |
| Stream Deck XL | 96 × 96 px | None |
| Stream Deck + | 120 × 120 px | 200 × 100 px per dial |
| Stream Deck + XL | 112 × 112 px | 200 × 100 px per dial |

Use vector glyph masters and test native-size raster proofs. Action-list icons and hardware key faces are different asset classes. Dial displays should communicate the active mode, current value, relevant scale and press action when supported. Use actual progress instead of fabricated progress. Retain user customization where supported.

These control rules establish the design direction only. The candidate action atlas, state applicability matrix, reference animation frames and dial proofs are available in the linked chapter. The two registered action UUIDs and visual specifications are now reconciled and their design masters finalized; runtime qualification, profiles, physical hardware and the other 28 action contracts remain pending. Do not interpret illustrative control examples as promises of functionality.

## VI. Production and governance

SAGA is the sole brand. Use text-only compatibility descriptors for Autodesk Fusion, Blender and Elgato Stream Deck. Do not incorporate third-party graphic marks without permission. Preserve authentic host screenshots. The existing Marketplace naming requirements remain controlling for store listings.

Keep source masters as SVG. Export PNGs only for targets that require raster artwork, with explicit pixel dimensions and appropriate transparency. Do not upscale small raster assets. Use optimized web SVG, explicit aspect ratios and accessible alternative text. Use the separate small-size mark for favicon and micro applications.

All production changes must be traceable to the governing brand revision. Review logo geometry, visual alignment, contrast, responsive layout, recognition, real hardware readability, print reproduction and packaging constraints before release. The former gradient artwork is retired from the current support repository; previous versions remain in Git history.

The support repository contains public brand and documentation assets only. Application, Marketplace and Stream Deck release packages are separately controlled. Update this book and the palette together when a new identity revision is approved.

**Revision record:** 1.0 — approved Werkform R2 identity, custom vector lettering, dark/light variants, semantic palette and initial digital/control standards. Hardware and physical print qualification remain open.

**Interaction supplement 1.1** — Workspace and Connection finalized artwork, state mapping, 200 ms connection pulse, native-size proofs and raster exports. No new registered actions or device compatibility claims.


**Interaction supplement 1.2 (review):** additive static CHECK CONNECTION Attention faces for generic discovery ambiguity. Accepted registered baseline remains 8d1b84d until the owner approves the supplemental artwork. See [registered action specification](streamdeck-registered.md).
