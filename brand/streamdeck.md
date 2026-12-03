---
layout: page
title: SAGA Werkform — Stream Deck visual standards
permalink: /brand/streamdeck.html
---

[← Brand book](index.md) · [Asset library](../assets/streamdeck/README.md) · [Action inventory](../assets/streamdeck/inventory.json) · [State matrix JSON](../assets/streamdeck/state-matrix.json)

**Werkform R2 visual standards · two registered action families reconciled; remaining artwork provisional.**

[Registered action artwork, runtime mapping and native proofs](streamdeck-registered.md) is the governing supplement for SAGA Workspace and SAGA Connection.

This chapter governs the appearance and semantics of the free SAGA companion, which requires the corresponding installed SAGA add-on. It does not establish shipping features. The two registered UUIDs and finalized artwork are documented in the supplement; all other action art remains provisional. The eight state categories derive from the approved Werkform R2 standard.

## 1. Complete visual state applicability matrix

**R** = required design coverage if the action is implemented as described. **C** = conditional on meaningful, authoritative host/SDK information. **—** = not applicable to the ordinary lifecycle. A cell does not establish that the plugin implements that action. The first 28 rows remain unregistered design candidates. The two named SAGA rows are reconciled against the engineering handoff. Unknown states must not be invented.

| Action | Ready | Active | Processing | Confirmed | Attention | Failed | Disabled | Offline |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| PROJECT | R | — | — | — | C | C | R | R |
| SAVE | R | — | C | R | C | C | R | R |
| PARTS | R | — | — | — | C | C | R | R |
| BOM | R | — | — | — | C | C | R | R |
| STEPS | R | — | — | — | C | C | R | R |
| ADD STEP | R | — | — | C | C | C | R | R |
| PREVIOUS | R | — | — | — | — | C | R | R |
| NEXT | R | — | — | — | — | C | R | R |
| CAPTURE | R | — | C | R | C | C | R | R |
| RETAKE | R | — | C | R | C | C | R | R |
| NORMAL | R | R | — | — | C | C | R | R |
| ISOLATE | R | R | — | — | C | C | R | R |
| GHOST | R | R | — | — | C | C | R | R |
| HIGHLIGHT | R | R | — | — | C | C | R | R |
| SHOW ALL | R | C | — | — | C | C | R | R |
| MARKUP | R | — | — | — | C | C | R | R |
| ARROW | R | R | — | — | C | C | R | R |
| CALLOUT | R | R | — | — | C | C | R | R |
| UNDO | R | — | — | — | C | C | R | R |
| REDO | R | — | — | — | C | C | R | R |
| VALIDATE | R | — | C | R | C | C | R | R |
| PUBLISH | R | — | C | R | C | C | R | R |
| ZOOM + | R | — | — | — | — | C | R | R |
| ZOOM - | R | — | — | — | — | C | R | R |
| FIT VIEW | R | — | — | — | — | C | R | R |
| ROTATE | R | C | — | — | — | C | R | R |
| OPACITY | R | C | — | — | — | C | R | R |
| SETTINGS | R | — | — | — | C | C | C | C |
| SAGA Workspace | R | R | C | — | C | C | R | R |
| SAGA Connection | R | R | — | — | C | — | — | R |

### Action-specific lifecycle requirements

- **PROJECT:** Open project/workspace; no persistent Active unless workspace visibility is exposed.
- **SAVE:** Host reports durable save; unsaved changes may be Attention if actionable.
- **PARTS:** Use availability and actual host rejection or actionable condition only; no persistent or success state unless defined by the SDK action.
- **BOM:** Use availability and actual host rejection or actionable condition only; no persistent or success state unless defined by the SDK action.
- **STEPS:** Use availability and actual host rejection or actionable condition only; no persistent or success state unless defined by the SDK action.
- **ADD STEP:** Use availability and actual host rejection or actionable condition only; no persistent or success state unless defined by the SDK action.
- **PREVIOUS:** At first step, Disabled if host reports boundary; no success flash for navigation.
- **NEXT:** At last step, Disabled if host reports boundary; no success flash for navigation.
- **CAPTURE:** Capture completion and optional review are separate facts; show Confirmed only after actual completion.
- **RETAKE:** Same lifecycle as capture; replace prior result only after host confirms.
- **NORMAL:** Active only when host confirms this visualization mode.
- **ISOLATE:** Active only when host confirms isolation.
- **GHOST:** Active only when host confirms ghosting.
- **HIGHLIGHT:** Active only when host confirms highlighting.
- **SHOW ALL:** Active only if Show All is a maintained host mode; otherwise a momentary command.
- **MARKUP:** Use availability and actual host rejection or actionable condition only; no persistent or success state unless defined by the SDK action.
- **ARROW:** Active only while host confirms the tool is selected.
- **CALLOUT:** Active only while host confirms the tool is selected.
- **UNDO:** Disabled when undo unavailable; no persistent Active.
- **REDO:** Disabled when redo unavailable; no persistent Active.
- **VALIDATE:** Confirmed = passed; Attention = actionable findings; Failed = validation execution failure, not ordinary findings.
- **PUBLISH:** Use real progress if exposed; Confirmed only after host reports completed output.
- **ZOOM +:** Use live value if exposed; no celebratory success or busy loop for normal movement.
- **ZOOM -:** Use live value if exposed; no celebratory success or busy loop for normal movement.
- **FIT VIEW:** Momentary view command; no persistent Active or success flash.
- **ROTATE:** Use live angle where exposed; Active only for a real maintained mode, not rotation event.
- **OPACITY:** Continuous value feedback; Active only if a maintained adjustment mode is exposed.
- **SETTINGS:** Local plugin settings may remain available when host is offline; host-specific settings need separate mapping.
- **SAGA Workspace:** Active means actual native palette visibility; Ready means one fresh authenticated session, palette closed and not busy. No separate success flash; use observed visibility.
- **SAGA Connection:** Read-only. Active means native palette visible, not activation of the key. No host operation, press, success, failure or disabled face.

## 2. Eight governing visual states

| State | Visual cue | Meaning |
| --- | --- | --- |
| Ready | Paper glyph, neutral surface | Available; inactive where a toggle is concerned |
| Active | Precision Cyan plus ON, selection or explicit mode | Confirmed persistent mode, never merely a key press |
| Processing | Cyan WORKING, real progress or restrained indeterminate motion | Host confirms work is in progress |
| Confirmed | Green check and outcome | Host confirms success, not a local dispatch |
| Attention | Amber plus warning/instruction | User action required or actionable findings |
| Failed | Red plus failure cue | Actual rejected or failed operation |
| Disabled | Reduced emphasis and unavailable cue | Host online but action unavailable |
| Offline | Broken link or OFFLINE | Host connection missing or stale |

OFF is an inactive Ready variant; REVIEW is an optional contextual substate (use Attention only if review is actually required). REQUEST is transient input feedback, not a ninth operational category. Legacy filenames containing disconnected refer to Offline. The artwork inventory includes reference faces beyond what individual actions need; the applicability matrix controls selection.

**Precedence:** Offline overrides stale host state; Disabled blocks execution where appropriate; failure or attention supersedes busy motion; a fresh confirmed host state overrides earlier feedback. Local settings may remain usable offline. Physical device disconnect is distinct from host disconnect: no visible device means no need to render physical updates.

Toggle: Ready → request → confirmed Active or Ready; show Processing only if transition is meaningfully pending; Failed only on real rejection. Save/Capture: Ready → request → Processing if reported → Confirmed, Attention or Failed; after a short confirmation dwell, refresh availability. Camera navigation: Ready → input → updated actual value/view; no routine success flash, spinner or persistent Active. Disabled at a real limit when appropriate. Never claim completion from a key press.

## 3. Action atlas — reference artwork

The following atlas contains 28 unregistered reference families, not production art. The Workspace and Connection masters are separately documented in the registered supplement. The [state matrix](../assets/streamdeck/state-matrix.json), not this artwork, governs applicable categories. Use [glyph masters](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/glyphs/) and [key masters](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/keys/). Final pictograms, label treatment and state faces require engineering reconciliation and design approval.

### Project and navigation

| Action | Monochrome glyph | Reference key |
| --- | --- | --- |
| PROJECT | ![PROJECT](../assets/streamdeck/glyphs/project.svg) | ![PROJECT](../assets/streamdeck/keys/project-ready.svg) |
| SAVE | ![SAVE](../assets/streamdeck/glyphs/save.svg) | ![SAVE](../assets/streamdeck/keys/save-ready.svg) |
| PARTS | ![PARTS](../assets/streamdeck/glyphs/parts.svg) | ![PARTS](../assets/streamdeck/keys/parts-ready.svg) |
| BOM | ![BOM](../assets/streamdeck/glyphs/bom.svg) | ![BOM](../assets/streamdeck/keys/bom-ready.svg) |
| STEPS | ![STEPS](../assets/streamdeck/glyphs/steps.svg) | ![STEPS](../assets/streamdeck/keys/steps-ready.svg) |
| ADD STEP | ![ADD STEP](../assets/streamdeck/glyphs/add-step.svg) | ![ADD STEP](../assets/streamdeck/keys/add-step-ready.svg) |
| PREVIOUS | ![PREVIOUS](../assets/streamdeck/glyphs/previous.svg) | ![PREVIOUS](../assets/streamdeck/keys/previous-ready.svg) |
| NEXT | ![NEXT](../assets/streamdeck/glyphs/next.svg) | ![NEXT](../assets/streamdeck/keys/next-ready.svg) |
| SETTINGS | ![SETTINGS](../assets/streamdeck/glyphs/settings.svg) | ![SETTINGS](../assets/streamdeck/keys/settings-ready.svg) |

### Capture and visualization

| Action | Monochrome glyph | Reference key |
| --- | --- | --- |
| CAPTURE | ![CAPTURE](../assets/streamdeck/glyphs/capture.svg) | ![CAPTURE](../assets/streamdeck/keys/capture-ready.svg) |
| RETAKE | ![RETAKE](../assets/streamdeck/glyphs/retake.svg) | ![RETAKE](../assets/streamdeck/keys/retake-ready.svg) |
| NORMAL | ![NORMAL](../assets/streamdeck/glyphs/normal.svg) | ![NORMAL](../assets/streamdeck/keys/normal-ready.svg) |
| ISOLATE | ![ISOLATE](../assets/streamdeck/glyphs/isolate.svg) | ![ISOLATE](../assets/streamdeck/keys/isolate-ready.svg) |
| GHOST | ![GHOST](../assets/streamdeck/glyphs/ghost.svg) | ![GHOST](../assets/streamdeck/keys/ghost-ready.svg) |
| HIGHLIGHT | ![HIGHLIGHT](../assets/streamdeck/glyphs/highlight.svg) | ![HIGHLIGHT](../assets/streamdeck/keys/highlight-ready.svg) |
| SHOW ALL | ![SHOW ALL](../assets/streamdeck/glyphs/show-all.svg) | ![SHOW ALL](../assets/streamdeck/keys/show-all-ready.svg) |
| ZOOM + | ![ZOOM +](../assets/streamdeck/glyphs/zoom-in.svg) | ![ZOOM +](../assets/streamdeck/keys/zoom-in-ready.svg) |
| ZOOM - | ![ZOOM -](../assets/streamdeck/glyphs/zoom-out.svg) | ![ZOOM -](../assets/streamdeck/keys/zoom-out-ready.svg) |
| FIT VIEW | ![FIT VIEW](../assets/streamdeck/glyphs/fit.svg) | ![FIT VIEW](../assets/streamdeck/keys/fit-ready.svg) |
| ROTATE | ![ROTATE](../assets/streamdeck/glyphs/rotate.svg) | ![ROTATE](../assets/streamdeck/keys/rotate-ready.svg) |
| OPACITY | ![OPACITY](../assets/streamdeck/glyphs/opacity.svg) | ![OPACITY](../assets/streamdeck/keys/opacity-ready.svg) |

### Markup and publication

| Action | Monochrome glyph | Reference key |
| --- | --- | --- |
| MARKUP | ![MARKUP](../assets/streamdeck/glyphs/markup.svg) | ![MARKUP](../assets/streamdeck/keys/markup-ready.svg) |
| ARROW | ![ARROW](../assets/streamdeck/glyphs/arrow.svg) | ![ARROW](../assets/streamdeck/keys/arrow-ready.svg) |
| CALLOUT | ![CALLOUT](../assets/streamdeck/glyphs/callout.svg) | ![CALLOUT](../assets/streamdeck/keys/callout-ready.svg) |
| UNDO | ![UNDO](../assets/streamdeck/glyphs/undo.svg) | ![UNDO](../assets/streamdeck/keys/undo-ready.svg) |
| REDO | ![REDO](../assets/streamdeck/glyphs/redo.svg) | ![REDO](../assets/streamdeck/keys/redo-ready.svg) |
| VALIDATE | ![VALIDATE](../assets/streamdeck/glyphs/validate.svg) | ![VALIDATE](../assets/streamdeck/keys/validate-ready.svg) |
| PUBLISH | ![PUBLISH](../assets/streamdeck/glyphs/publish.svg) | ![PUBLISH](../assets/streamdeck/keys/publish-ready.svg) |

## 4. Hardware and asset construction

| Device | SDK type | Keys | Native key proof | Encoders / feedback |
| --- | --- | --- | --- | --- |
| Stream Deck XL | 2 | 32 | 96 × 96 | None |
| Stream Deck + | 7 | 8 | 120 × 120 | 4; 200 × 100 per dial |
| Stream Deck + XL | 13 | 36 | 112 × 112 | 6; 200 × 100 per dial |
| Corsair Galleon 100 SD | 12 | 12 | Verify actual dimensions | 2 physical dials; native layers; verify feedback geometry/events |
| Corsair G-Keys | 4 | Model-dependent | No LCD assumed | Verify model |
| Corsair Voyager | 6 | Model-dependent capacitive keys | Verify model | Optional capability-based compatibility |

The + and + XL use per-dial layouts; the full-width strip proofs are composition previews, not a single renderable SDK layout. Corsair requires dedicated hardware and SDK qualification. Preserve native layer switching. Detect device type and available controls rather than hard-code assumptions.

Transparent white action-list icons use a 64-unit glyph grid and a 40 px SVG canvas. Key faces use a 144-unit viewBox with short labels and explicit state cues. SVG is preferred; where raster images are required, SDK key assets use 72/144 px, action icons 20/40 px. Physical proof tiles use the native key dimensions. Preserve user custom images/titles; avoid duplicate baked and native labels. Arial is a provisional proof typeface, not the custom SAGA wordmark.

| Device | All action faces | State proof |
| --- | --- | --- |
| XL | [96 px action sheet](../assets/streamdeck/proofs/xl-ready.svg) | [96 px state sheet](../assets/streamdeck/proofs/xl-states.svg) |
| + | [120 px action sheet](../assets/streamdeck/proofs/plus-ready.svg) | [120 px state sheet](../assets/streamdeck/proofs/plus-states.svg) |
| + XL | [112 px action sheet](../assets/streamdeck/proofs/plus-xl-ready.svg) | [112 px state sheet](../assets/streamdeck/proofs/plus-xl-states.svg) |

The common Capture example shows the visual vocabulary, not a Capture-specific list of valid states.

## 5. Provisional motion references

The only finalized motion is the bounded connecting pulse documented in the [registered action supplement](streamdeck-registered.md). The following examples belong to unregistered actions and must not be integrated without contracts.

| Sequence | Artwork | Rule |
| --- | --- | --- |
| Capture | [Frames](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/motion/capture/) | Framing motif while processing |
| Retake | [Frames](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/motion/retake/) | Indeterminate while processing |
| Save | [Frames](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/motion/save/) | Indeterminate while processing |
| Validate | [Frames](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/motion/validate/) | Indeterminate while processing |
| Publish | [Frames](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/motion/publish/) | Page motif; not a progress percentage |

Each sequence has eight static SVG frame files, candidate 125 ms intervals. Some motifs repeat. Use dynamic image updates only while the host reports processing; runtime GIF playback is not supported. Stop on success, error, attention, disabled, offline or action hidden. Do not loop at idle. Skip animations for instantaneous work, use real progress when available, prefer a static fallback if update load or user preference demands it. Acknowledgement 80–120 ms and confirmation dwell 600–1000 ms are candidate targets, not artificial waits. Never animate camera navigation merely to show a press.

## 6. Provisional dial feedback and profile composition

No encoder action is currently registered; no dial-specific mapping or final artwork is approved.

[Reusable 200 × 100 background](../assets/streamdeck/dials/background.svg). Candidate tiles: [Step](../assets/streamdeck/dials/step-proof.svg), [Zoom](../assets/streamdeck/dials/zoom-proof.svg), [Rotation](../assets/streamdeck/dials/rotation-proof.svg), [Opacity](../assets/streamdeck/dials/opacity-proof.svg), [Value](../assets/streamdeck/dials/value-proof.svg), [Mode](../assets/streamdeck/dials/mode-proof.svg).

[+ four-tile strip proof](../assets/streamdeck/proofs/plus-strip.svg) · [+ XL six-tile strip proof](../assets/streamdeck/proofs/plus-xl-strip.svg).

Use dynamic text and bar items over the background; proof values and press hints are examples only. Reserve x=10–190, y=6–26 for labels; y=28–58 for values; y=63–67 for scale; y=74–94 for hints. No scale for categorical/unbounded values. Unknown value is unavailable, not zero. XL uses direct keys or +/- where supported; + prioritizes eight frequent/contextual controls; + XL groups direct actions and six dial slots; Galleon uses a separate verified profile. Profiles depend on device and OS; no installable profiles are approved here.

## 7. SDK engineer acceptance criteria

Return a UUID-keyed matrix with each actual action, exact behavior, state applicability, host event or predicate, timeout/recovery policy, supported controllers, device-specific capability, artwork path and qualification result. Explicitly justify any deviation from the eight categories. Confirm native binary state versus runtime image/title feedback, and respect user overrides. Test external host changes, repeated input, cancellation, stale responses, host/device disconnect, reconnect, visibility changes, dial layers and physical readability. Do not ship unsupported candidate actions or unapproved artwork.

Official technical references: [Devices](https://docs.elgato.com/streamdeck/sdk/guides/devices/), [Manifest](https://docs.elgato.com/streamdeck/sdk/references/manifest/), [Keys](https://docs.elgato.com/streamdeck/sdk/guides/keys/), [Layouts](https://docs.elgato.com/streamdeck/sdk/references/layouts/), [Plugin guidelines](https://docs.elgato.com/streamdeck/sdk/style-guide/plugin-guidelines/). Device-specific resolution and firmware behavior must be checked on actual hardware.

## Registered discovery ambiguity — review supplement

The proposed static amber CHECK CONNECTION Attention variant distinguishes generic ambiguity from verified distinct-process multiple Fusion sessions. See [registered artwork supplement](streamdeck-registered.md). No new category, action, animation or dial capability is introduced.
