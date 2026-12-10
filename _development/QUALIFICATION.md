# Qualification and engineering evidence

Revision 0.13 | 2026-12-10

## Gate 0 — intake
Fusion 1.0.1 installed archive accepted. Frozen Stream Deck source preserved and original Fusion baseline matched. Installed source syntax checks passed. Handoff reports 139 automated passes (60/18 Python, 29/32 JavaScript); independently reproduced all 139 on 2026-12-05 in an isolated extraction. See REGRESSION_BASELINE.md for commands and limitations.

## Gate 1 — actual Fusion Personal Use probes
Fusion 2707.1.23 / Python 3.14.7. Raw probe statuses:

| Laboratory | Pass | Review | Fail | Deferred | Cleanup |
|---|---:|---:|---:|---:|---|
| 0.1.0 | 1 | 0 | 1 | 5 | Closed |
| 0.1.1 | 8 | 7 | 0 | 4 | Closed |
| 0.2.0 | 7 | 3 | 0 | 2 | Closed |

Initial camera extents error was a projection-handling defect, not a demonstrated license restriction. Corrected tests separated camera failures from independent probes.

| Probe | Bounded demonstrated result | Open |
|---|---|---|
| F01 | Personal Use detection | Other entitlement/capability matrix |
| F02/F03/P_BOM | Nested/repeated occurrence inventory and counts | Body policy, linked designs, reconciliation |
| F04/F04B | Same-session resolution and rename recovery | Saved/reopened/versioned documents, replacements/reparenting |
| F07/F10 | Perspective camera restoration and framing | Other projection modes, persistent scenes |
| F05/F08/P_GRAPHICS | Nondestructive displaced, ghosted, highlighted graphics; nested sibling visibility | Complex joints, linked assemblies, failure/recovery, styling |
| F06 | Opaque and genuine-alpha capture | Other sizes/styles/render contexts |
| RESTORE | Fixture timeline/transforms preserved; original/restored image hashes identical | General lifecycle and CAD safety |
| F09 | Calibrated projection residuals 0.60/0.55/0.63 px | Other cameras, cropping, occlusion, anchored editing |
| F11 | Geometry edit 24.0 to 33.6 cm³; unrelated revision ID also changed | Qualified dependency-specific fingerprints; volume alone insufficient |
| F12 | Installation frames generated; sample MP4 encoded externally | Integrated video pipeline and distribution dependencies |
| F13 | Valid nested world-space mesh indices and separated bounds | Browser viewer/materials/optimization/consent |
| F14 | Temporary section intersection geometry | Finished cutaways |
| F15 | 100 simple occurrences: inventory 0.012 s, capture 0.110 s, 24 graphics instances 0.922 s, full probe 2.866 s | Complex geometry and sustained performance |

Gate 1 passed for bounded architectural feasibility, not production qualification. No production SAGA modifications. Keep raw evidence outside Git; fingerprints in BASELINE.md.

## Proposed acceptance targets — not measured product results
First three-step sample manual under 5 minutes; 40% less authoring time versus 1.0.x on a fixed benchmark; exact supported BOM counts; no loss of committed work; no unauthorized CAD mutation; reproducible scenes; no missing/clipped publication content; correct external command feedback. Establish baseline, test method and reviewed targets before claiming them.

See ACCEPTANCE_MATRIX.md for T01–T20 and COMPETITIVE_ASSESSMENT.md for B01–B08. Benchmark equal assemblies and outputs across baseline, candidate and BuildBook. Include simple assembly, repeated hardware, nested/mirrored subassemblies, variants, revised design, complex jointed and linked assemblies, performance, novice workflow and failure recovery. Separate unsupported operations from failures. Obtain owner consent before cloud fixture creation.

## Gate 4 derived implementation runtime
See [G4D1 runtime record](../checkpoints/2026-12-05_G4D1_RUNTIME.md). Six PASS, one visual REVIEW accepted, three DEFERRED, no FAIL, fixture closed. Evidence checksums verified. Actual Personal Use host, disposable local project service, simulated SAGA entitlement. Save/migration and nested single-leaf preview/restoration demonstrated. Not installed palette, saved/linked identity, commercial or power-loss qualification.

## G4D4 runtime
Eight automatic PASS, one visual REVIEW accepted for motion/restoration, three DEFERRED, zero FAIL; fixture closed. Four nested occurrences resolved after actual same-version saved design reopen, distinct contexts preserved, incorrect bindings rejected, clean afterward. Catalog apply/undo/save and asset preservation passed with simulated SAGA entitlement. See [G4D4 runtime](../checkpoints/2026-12-05_G4D4_RUNTIME.md). No linked/cross-version, commercial, installed palette or power-loss qualification. G4D5 native scene pipeline remains open.

## G4D5 runtime
Three PASS, one visual REVIEW accepted for native scene pipeline, three DEFERRED, no FAIL; fixture closed. Scene record, actual camera/leaf preview, byte-identical native restoration, local transactional capture commit, old image/source preservation and review flags demonstrated. All three images decoded, alpha 0–255. Dark ghost style open. Synthetic binding, Windows directory sync unsupported. See [G4D5 runtime](../checkpoints/2026-12-05_G4D5_RUNTIME.md). No linked/cross-version, commercial, installed palette or power-loss qualification. G4D6 native multi-scene/cue qualification open.

## G4D6 runtime and combined regression (2026-12-06)
Three PASS, one visual REVIEW, three DEFERRED, zero FAIL; fixture closed. Two styled targets, actual transparency, camera/native restoration and capture commitment demonstrated. Ghost contrast and cue occlusion/intent remain review issues. 336 offline cases rerun and separate combined branch/scene probe passed; cross-branch allocation issue G4-R04 reproduced. See [runtime record](../checkpoints/2026-12-06_G4D6_RUNTIME.md).

## G4D8 native attempt (2026-12-06)
Incomplete / REVIEW_REQUIRED. Twelve successful native events, five scene.targets ValueErrors, zero captures or saves, no image evidence; final native-state comparison false, no owned restoration pending, cleanup REVIEW_REQUIRED. Exact rejection reason not captured. Original disposable project and branch data unchanged. Owner reported unclear test instructions and no visible effect. See [runtime record](../checkpoints/2026-12-06_G4D8_RUNTIME.md). No immediate rerun requested pending investigation; do not qualify native scene authoring from this evidence.

## G4D9 follow-up (2026-12-06)
G4D8 rejection cause remains unknown. New structured reason/count/index feedback and original-pane prepared capture integration passed 410 Python and 18 browser cases offline. Exact embedded working-pane test prepared; user will select after opening pane, observe readiness, image and restore, then save disposable guide and export evidence. No actual native pass yet. See [G4D9](../checkpoints/2026-12-06_G4D9.md).

## G4D9 native startup and correction
Three identical incomplete reports, one successful ping and zero scene/capture/save calls per attempt. Owner screenshot blank pane; no selection fault inferred. [Runtime](../checkpoints/2026-12-06_G4D9_RUNTIME.md). Test-only right docking, nonblocking lifetime and layout health diagnostics pass offline, root cause and actual paint remain unconfirmed. [G4D9R1](../checkpoints/2026-12-06_G4D9R1.md). Native verification required before capture; no production activation.

## G4D9R1 native startup
Visible docked pane confirmed by owner screenshot and seven healthy browser samples, zero recorded errors, resource checks passed. Overall diagnostic incomplete by design: ping only, no selection/capture/save. CRC, report and source/palette identity verified. No pending owned restoration. Startup passed, prepared capture unqualified. See [runtime](../checkpoints/2026-12-06_G4D9R1_RUNTIME.md).

## G4D9R1 subsequent capture and R2B follow-up
Further R1 runtime evidence confirms 50 successful events, three one-occurrence reviews, eight rejected reviews and failed prepared capture; zero captures/saves, no owned restore pending. Actual cause not proven. [Evidence](../checkpoints/2026-12-06_G4D9R1_CAPTURE_ATTEMPT.md). Ordinary capture absent from R1 router. R2B fixes router and introduces hierarchy and reviewed-image pipeline, 444 Python + 23 browser cases passed offline twice. [Checkpoint](../checkpoints/2026-12-06_G4D9R2B.md). Actual native geometry, fit, viewport capture and ordinary route qualification still required.

## G4D9R2B runtime and R2C follow-up
One ordinary native capture, four hierarchy groups, prepared preview failed restoration, three unresolved reviews, no saved images, original guide preserved. [R2B evidence](../checkpoints/2026-12-06_G4D9R2B_RUNTIME.md). Exact cause unknown. R2C full workflow passed offline; adds precise restoration telemetry and visible feedback. Native restoration not yet resolved; one consolidated native run required, stop and export on failure. [R2C](../checkpoints/2026-12-06_G4D9R2C.md).

## G4D9R2C native and R2D follow-up
Three native catalog previews/cancels, no apply or scene capture; first finalization RuntimeError, other two incomplete and no pending restoration. Screenshot classifications not proof of CAD invalidity. [Evidence](../checkpoints/2026-12-06_G4D9R2C_RUNTIME.md). Expanded partial inventory passed offline 474 Python + 26 Chromium twice. New actual catalog apply and restoration test required. [R2D](../checkpoints/2026-12-06_G4D9R2D.md).

## G4D9R2D native and R2E follow-up
Native partial catalog draft applied, five successful calls, four draft rows per owner screenshot, saved catalog count zero, no Save or captures. No pending owned restoration. [Runtime](../checkpoints/2026-12-09_G4D9R2D_RUNTIME.md). R2E 494 Python + 28 Chromium cases passed twice; native expanded review and scene restoration remain unqualified. [Checkpoint](../checkpoints/2026-12-09_G4D9R2E.md).

## R2E native scale and usability (2026-12-09)
Large-model review rejected by pilot cap, finalization RuntimeError unknown; second model 62 rows, one draft addition, no saved items, no capture. Exact source and evidence verified. No new restoration qualification. [Runtime](../checkpoints/2026-12-09_G4D9R2E_RUNTIME.md) records proposed corrective direction.

## G4D9R2F large inventory qualification
Offline pass 513 Python and 33 browser twice. Synthetic 1250/2500 candidate inventories, repeated occurrences, verified saved draft, page/filtered bulk/exception handling and responsive same-pane mock layout. Native scale and actual sizing still require evidence, final full project response risk. Prior restore and finalization errors unresolved. [R2F](../checkpoints/2026-12-10_G4D9R2F.md).
