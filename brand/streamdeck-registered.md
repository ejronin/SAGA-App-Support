---
layout: page
title: SAGA Werkform — Registered Stream Deck artwork
permalink: /brand/streamdeck-registered.html
---

[Brand Book](index.md) · [Visual standards](streamdeck.md) · [UUID asset mapping](../assets/streamdeck/registered-action-assets.json) · [Raster exports](../assets/streamdeck/registered-raster-exports.zip)

**Werkform R2 / registered artwork 1.0.** Engineering reconciliation 1.0; plugin 0.1.2.0, Workstation Test B. Finalized design masters for the two registered Keypad action families only. Test B, SDK integration and physical device qualification are separate and remain outstanding. The other 28 candidate actions and all dial artwork remain provisional.

## Action identity and state applicability

| Action | UUID | Ready | Active | Processing | Confirmed | Attention | Failed | Disabled | Offline |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SAGA Workspace | `com.ejronin.saga-poc.open` | R | R | C | — | C | C | R | R |
| SAGA Connection | `com.ejronin.saga-poc.status` | R | R | — | — | C | — | — | R |

Both use Keypad controllers with one manifest state and runtime feedback. R = required design coverage; C = conditional on authoritative state; — = no independent face.

Workspace toggles native palette visibility in already-running Fusion; close is clean-only. No Fusion launch, project close, discard or add-in unload. Connection is a read-only indicator with no key-down operation. Native visibility is independent of browser readiness, entitlement and enablement. Success resolves to observed Closed/Open without a green success flash.

## Finalized design masters

### Workspace

| Face | Artwork | Selection |
| --- | --- | --- |
| Closed | ![Closed](../assets/streamdeck/keys/toggle-saga-ready.svg) | One fresh authenticated session, closed, not busy |
| Open | ![Open](../assets/streamdeck/keys/toggle-saga-active.svg) | Native palette visible; subject to busy/unavailable/pending precedence |
| Offline | ![Offline](../assets/streamdeck/keys/toggle-saga-offline.svg) | No usable fresh authenticated session |
| Connecting | ![Connecting](../assets/streamdeck/keys/toggle-saga-connecting.svg) | Actual bounded discovery, not host Processing |
| Multiple Fusion | ![Multiple Fusion](../assets/streamdeck/keys/toggle-saga-attention.svg) | Multiple authenticated sessions; never silently choose one |
| Check Fusion | ![Check Fusion](../assets/streamdeck/keys/toggle-saga-check-fusion.svg) | Known connected host with actionable guard refusal or unresolved unknown |
| Unavailable | ![Unavailable](../assets/streamdeck/keys/toggle-saga-disabled.svg) | Known unavailable action; do not imply close is guaranteed |
| Busy | ![Busy](../assets/streamdeck/keys/toggle-saga-busy.svg) | Host reports busy |
| Opening | ![Opening](../assets/streamdeck/keys/toggle-saga-processing.svg) | Correlated queued/running open |
| Closing | ![Closing](../assets/streamdeck/keys/toggle-saga-closing.svg) | Correlated queued/running close |
| Failed | ![Failed](../assets/streamdeck/keys/toggle-saga-failed.svg) | Explicit failure or known non-actionable rejection, fresh visibility not matching intent |

[Transparent white Workspace list icon](../assets/streamdeck/glyphs/toggle-saga.svg).

### Connection

| Face | Artwork | Selection |
| --- | --- | --- |
| Connected | ![Connected](../assets/streamdeck/keys/connection-ready.svg) | One fresh authenticated session, palette closed |
| SAGA Open | ![SAGA Open](../assets/streamdeck/keys/connection-active.svg) | One fresh authenticated session, palette visible |
| Offline | ![Offline](../assets/streamdeck/keys/connection-offline.svg) | No usable fresh authenticated session |
| Multiple Fusion | ![Multiple Fusion](../assets/streamdeck/keys/connection-attention.svg) | Multiple authenticated sessions |
| Connecting | ![Connecting](../assets/streamdeck/keys/connection-connecting.svg) | Bounded actual discovery |

[Transparent white Connection list icon](../assets/streamdeck/glyphs/connection.svg).

Generic discovery ambiguity uses CHECK CONNECTION, not MULTIPLE FUSION, as defined in the review supplement below. Connection has no Press, Processing, Confirmed, Failed or Disabled art; busy does not disable observation.

## Construction and color

144-unit square master, Carbon #171C22 background, Paper #F2EFE7 outlined Inter Bold labels. Solid border 5 units wide, inset 3 units, rounded corners. Green #70D3A0 for both connected idle states, red #FF8383 for Offline, amber #E6B45C for actual connecting and static multiple-session attention. Green also denotes known authenticated connected host on conditional command faces; small cyan/amber/red/alloy marker communicates Processing/Attention/Failed/Disabled separately. A red failure marker does not mean transport Offline. Do not animate attention, idle, offline, disabled or failure. No third-party marks.

Workspace embeds the canonical book polygons at uniform scale, 46% for one-line faces and 37% for two-line faces; at 72 px use the canonical simplified micro geometry. No text over the mark. Connection uses a literal link pictogram. The glyph canvas is 64 units, list SVG 40 px; list icons are white/transparent. The labels are outlines, not a font dependency or the SAGA wordmark. Do not add duplicate titles. The existing manifest disables editable user titles; agree on opt-out/custom artwork policy before production.

## Connecting animation

Six static SVG frames per family, at the existing 200 ms tick (1.2 s cycle); amber border only, interpolated against Carbon at opacity 100/82/62/48/62/82%. No logo motion, flashing text, fabricated progress or idle loop. The full amber static face is the fallback. Start only when actual discovery is in progress before a usable session exists. Stop on discovery result, hidden context, disconnection, ambiguity, or bounded discovery completion. Do not restart on ordinary healthy polling. No independent opening/closing animation is required; those faces are conditional static labels, not simulated progress.

[Workspace frames](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/motion/toggle-saga-connecting) · [Connection frames](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/motion/connection-connecting)

![96-pixel connecting frames](../assets/streamdeck/proofs/registered-connecting-96.png)

## Native-size digital proofs and exports

| Device | Proof |
| --- | --- |
| XL, 96 px | [PNG](../assets/streamdeck/proofs/registered-xl.png) · [SVG](../assets/streamdeck/proofs/registered-xl.svg) |
| +, 120 px | [PNG](../assets/streamdeck/proofs/registered-plus.png) · [SVG](../assets/streamdeck/proofs/registered-plus.svg) |
| + XL, 112 px | [PNG](../assets/streamdeck/proofs/registered-plus-xl.png) · [SVG](../assets/streamdeck/proofs/registered-plus-xl.svg) |
| SDK 72 px, micro variant | [PNG](../assets/streamdeck/proofs/registered-sdk-72.png) |
| Corsair Galleon 100 SD | Vector masters only; LCD geometry/layers/events unqualified |
| Corsair GKeys and Voyager | Optional capability-based input; no display/dial assumptions |

![Registered XL native proof](../assets/streamdeck/proofs/registered-xl.png)

[Raster exports ZIP](../assets/streamdeck/registered-raster-exports.zip) includes 72/144 SDK PNGs, 96/112/120 native PNGs, 20/40 transparent list PNGs and proof sheets. For Workspace 72 px use the [micro SVG variants](https://github.com/ejronin/SAGA-App-Support/tree/main/assets/streamdeck/micro). The [UUID-keyed mapping](../assets/streamdeck/registered-action-assets.json) specifies exact relative paths and proof order. Proofs are digital raster studies, not measured physical hardware results. No encoder action is currently registered; existing dial tiles are illustrative only. Do not assume Galleon touch events or Plus strip dimensions.

## Runtime contract and acceptance

One fresh authenticated protocol-1 session or offline/ambiguous; fresh state supersedes stale feedback. A late desired visibility in the same session reconciles without replay. Unknown is uncertainty, not failure; never automatically replay. The existing generic alert does not distinguish unavailable, rejection and uncertainty; typed outcomes are required before conditional faces can be enabled reliably. Do not infer dirty data or entitlement-specific reasons from generic rejection. Offline supersedes stale host state, discovery resolves separately from host command processing, and a pending correlated operation must be distinguished from ordinary busy. Use Disabled when the authenticated host/action is actually unavailable; the Connection indicator still reflects visibility.

Timing is from the handoff: 500 ms discovery poll, 2 s HTTP call timeout, 250 ms command status polling, nominal 12 s polling budget (not a hard end-to-end deadline), 8 s native open wait, 2 s close guard and 2 s browser snapshot validity. Use the existing 200 ms connection animation interval. No fabricated completion percentages.

Test B remains unchanged. Verify actual native visibility, clean-only close, cancellation, repeated input, stale responses, host/device disconnect and reconnect, multiple sessions, no Fusion launch, physical legibility and customization. Maintain UUIDs and assignments. Both manifest actions currently disable multi-actions and key logic; this artwork does not change those behaviors. Finalized visual masters do not establish release readiness or any new supported action or device.

## Discovery ambiguity supplement — 1.1 review

Accepted artwork baseline: [8d1b84d](https://github.com/ejronin/SAGA-App-Support/commit/8d1b84d44eab77ce0e0489421644a92aa0210cd0). Owner visual approval pending for the additive artwork only. Engineering reports six controlled-fixture tests passed for the separate discovery classification prototype; this does not qualify runtime integration or change Test B.

| Discovery result | Face |
| --- | --- |
| No authenticated session | Offline |
| One authenticated session | Connected / Closed / Open as appropriate |
| Multiple authenticated sessions with distinct recorded process IDs | Multiple Fusion |
| Excessive pairing files | Check Connection |
| Duplicate process identifiers | Check Connection |
| Invalid authentication or session mismatch | Exclude from verified sessions |

| Action | Static face |
| --- | --- |
| Workspace | ![Check Connection](../assets/streamdeck/keys/toggle-saga-check-connection.svg) |
| Connection | ![Check Connection](../assets/streamdeck/keys/connection-check-connection.svg) |

The amber border remains static. This is an Attention variant, not a new operational category. Do not attempt a command, select an ambiguous session, display green connection health, or restart the connecting pulse on this result. The Workspace CHECK FUSION face remains separate for a known connected host. Preserve read-only Connection behavior, UUIDs, all original files and animation frames.

[Native-size proof](../assets/streamdeck/proofs/registered-check-connection.png) (72, 96, 112, 120, 144 px left to right; Workspace top). [Raster delta](../assets/streamdeck/registered-check-connection-raster-delta.zip): ten PNGs in the existing size/key directory convention. Apply alongside—not instead of—the accepted archive. [UUID mapping](../assets/streamdeck/registered-action-assets.json). Test B remains the unchanged next functional gate.
