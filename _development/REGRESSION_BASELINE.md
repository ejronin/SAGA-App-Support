# Independent regression baseline

Revision 0.27 | 2026-12-10 | DEMONSTRATED in isolated engineering environment

Re-extracted installed Fusion and frozen Stream Deck archives into separate working directories. Original SHA-256 values match BASELINE. Reproduced frozen Test C tests using the documented commands in its handoff, without installing or resuming feature development. Python 3.13.5; Node v22.16.0; Linux engineering environment, simulated hosts and local tests. Actual Fusion runtime is Python 3.14.7 from Gate 1; production Stream Deck manifest requires Node 24.

| Command (relative to extracted Test C) | Pass | Fail | Exit |
|---|---:|---:|---:|
| python -m unittest discover -s regression -p 'test_*.py' | 60 | 0 | 0 |
| python -m unittest discover -s tests -p 'test_*.py' | 18 | 0 | 0 |
| (cd regression && node --test test_*.mjs test_*.cjs) | 29 | 0 | 0 |
| node --test tests/test_*.mjs | 32 | 0 | 0 |
| Total | 139 | 0 | — |

Verified 195/195 handoff checksums after execution. Frozen originals remain unchanged. No missing-art guard bypass, physical hardware test or candidate installation. Nine unrecovered historical Test A tests remain a coverage gap. These tests cover the frozen candidate and simulated contracts, not the entire shipping Fusion application.

## Shipping-source smoke checks
Used original 1.0.1 repository/domain code directly, in a temporary synthetic project with product metadata, catalog item, instruction and capture path:
- Schema-12 save/load reserialization equality: PASS (IDs, catalog, instruction, capture path).
- Unsupported future schema 999 rejected: PASS.
These are two bounded smoke assertions, not a full migration or asset-integrity test.

## Disposition
Use this as independently reproduced pre-modernization evidence. Preserve historical test suites and add focused baseline/migration cases against actual shipping source. Raw logs retained outside public Git. No production source changes or new host runtime test.

## Gate 4A verification
Frozen suite re-run: 139/139, 195/195 checksums. Added 38 cases against isolated foundation and actual original repository/domain code; reproduced in a clean extraction plus checkpoint overlay. The 8 repository cases include twelve synthetic version subcases. Two additional defect probes are recorded as defects, not passes. See GATE4A_FOUNDATION.md for precise scope and artifact hash. No production source replaced or host tests performed.

## Gate 4B verification
66/66 cases in derived copy and clean reconstruction, including 38 prior cases, 27 new verification cases and one explicit G4-R03 defect reproduction. Original 122/123 files byte-identical; one derived repository source file changed. Prior frozen 139/139 evidence not rerun. See [G4B checkpoint](../checkpoints/2026-12-05_G4B.md) for archive fingerprints and limits.

## Gate 4C1 verification
114/114 cases passed twice, including clean reconstruction. 66 inherited cases with G4-R03 converted from defect reproduction to regression, 42 service asset cases across two save modes, six opt-in transaction-specific cases. Initial fixture error (required manual title missing) corrected; final run no failures or skips. 15/15 payload hashes, 55 Python sources parsed, 120/123 original entries preserved. Prior frozen 139/139 not rerun. See [G4C1](../checkpoints/2026-12-05_G4C1.md). No real Fusion or Windows testing.

## Gate 4C2 verification
139/139 current offline cases passed in working copy and clean reconstruction (114 inherited + 25 new). Initial module discovery failure resolved by adding Contents to PYTHONPATH. 17/17 payload hashes; 56 Python sources parsed; 120/123 original entries preserved. The separate frozen 139/139 result is historical and not included or rerun. See [G4C2](../checkpoints/2026-12-05_G4C2.md). No actual Fusion/Windows/hardware qualification.

## Gate 4C3 verification
171/171 cases passed in working copy and clean reconstruction (139 inherited + 32 new). 21/21 payload hashes, 58 Python sources parsed, 120/123 original entries preserved. Verified native Save pilot and migration-copy foundation; no live Fusion/Windows tests. Separate frozen 139/139 prior evidence not rerun. See [G4C3](../checkpoints/2026-12-05_G4C3.md).

## Gate 4D1 verification
201/201 offline cases passed in working copy and clean reconstruction (171 inherited + 30 new). 27/27 payload hashes, 62 Python sources parsed, 120/123 original entries preserved. Standalone runtime diagnostic namespace loader and two storage probes passed Linux smoke. Actual Fusion/Windows not yet tested. See [G4D1](../checkpoints/2026-12-05_G4D1.md). Separate frozen 139-case baseline not rerun.

## Gate 4D2 verification
219/219 offline cases twice (201 inherited + 18 reconciliation). 30 payload hashes verified, 63 bundle Python files parsed, 120/123 original files unchanged. See [G4D2](../checkpoints/2026-12-05_G4D2.md). Earlier G4D1 runtime evidence is bounded and not a test of G4D2 code.

## Gate 4D3 verification
250/250 Python and 8/8 Chromium browser cases passed in working copy and clean reconstruction. 38/38 payload hashes, 65 Python sources parsed, 117/123 original entries preserved. Browser fixture uses actual derived palette and service with simulated host/licensing; not Fusion embedded-browser qualification. See [G4D3](../checkpoints/2026-12-05_G4D3.md). Prior frozen 139 tests not rerun.

## Gate 4D4 verification
266/266 Python cases in working copy and clean reconstruction (250 inherited + 16 new), 43/43 payload hashes, 67 Python sources parsed, 117/123 original entries unchanged. Prior 8 browser cases unchanged and not rerun. Exact embedded diagnostic smoke passed simulated host including consent decline, dirty refusal, sanitized failure, reopen, catalog/storage/migration. Actual saved document reopen remains open. See [G4D4](../checkpoints/2026-12-05_G4D4.md).

## Gate 4D5 verification
305/305 Python cases in working copy and clean reconstruction (266 inherited + 39 new), 51/51 payload hashes, 70 Python sources parsed, 117/123 original entries unchanged. Exact embedded scene diagnostic smoke passed with simulated camera/preview/capture ports and actual scene store and runner. Prior browser and frozen suites not rerun. See [G4D5](../checkpoints/2026-12-05_G4D5.md). G4D4 actual runtime recorded separately; not qualification of new G4D5 code.

## Gate 4D6 verification
336/336 Python cases in working copy and clean reconstruction (305 inherited + 31 new). 61/61 payload hashes, 74 bundle Python sources parsed, 117/123 original entries preserved. Exact embedded multi-scene diagnostic smoke passed with simulated host ports. G4D5 actual scene runtime recorded separately; not qualification of G4D6. Prior browser/frozen tests not rerun. See [G4D6](../checkpoints/2026-12-05_G4D6.md).

## G4D7 verification
350/350 Python and 10/10 Chromium cases in working copy and clean reconstruction. 70/70 payload hashes, 74 Python files parsed, JS syntax checked, 112/123 original entries preserved. Combined branch and scene regression retained. G4-R04 corrected offline; actual installed markup workflow not qualified. See [G4D7](../checkpoints/2026-12-06_G4D7.md).

## G4D8 verification
384/384 Python and 13/13 Chromium cases in working copy and clean reconstruction. 82/82 payload hashes, 77 bundle Python sources parsed, original palette JS syntax checked, 112/123 original entries preserved. Exact embedded source/fixture smoke passed. Earlier test-fixture naming collision corrected. Browser scene pilot uses real derived bridge/session with simulated host ports, not actual native palette events. See [G4D8](../checkpoints/2026-12-06_G4D8.md). Native evidence required.

## G4D9 verification
410/410 Python and 18/18 Chromium cases passed in working copy and clean reconstruction. 91/91 payload checksums, 78 Python sources parsed, palette JS syntax passed, 112/123 original files preserved. Actual original pane, project service and prepared capture bridge tested with simulated CAD ports. No-op step dirty defect and malformed-step partial edit corrected. Exact embedded diagnostic smoke passed. See [G4D9](../checkpoints/2026-12-06_G4D9.md). Actual Fusion runtime remains open.

## G4D9R1 verification
414/414 Python and 20/20 Chromium cases twice (410+4 and 18+2), 96 payload hashes and archive CRC verified; no application bundle changes from G4D9. Native event mocks and inline resource fixture only; local file navigation blocked by policy, embedded Fusion paint not qualified. See [G4D9R1](../checkpoints/2026-12-06_G4D9R1.md).

## G4D9R2A verification
418/418 Python cases in working copy and clean reconstruction; 20/20 browser cases in working copy; 98 payload hashes verified. Interim multi-body local leaf preview and tight-bound comparison, four new mocked regressions. Native failure cause unconfirmed; individual body, subassembly, automatic explosion and visual feedback remain open. No refreshed runtime script. See [G4D9R2A](../checkpoints/2026-12-06_G4D9R2A.md).

## G4D9R2B verification
444/444 Python and 23/23 Chromium cases in working copy and clean reconstruction (26+3 new cases), 108/108 payload hashes, archive CRC, 81 Python bundle sources parsed, 112/123 original entries unchanged. New hierarchy mock includes actual mathematical rotated geometry, repeated instances and mixed root/parent bodies. Preview attachment and ordinary capture route verified with simulated ports. Historical pinned palette fixture corrected, actual current embedded candidate tested. No actual Fusion run. See [G4D9R2B](../checkpoints/2026-12-06_G4D9R2B.md).

## G4D9R2C verification
456/456 Python, 25/25 Chromium in working copy and clean reconstruction. 114 payload checksums, ZIP CRC, 81 Python sources parsed, 112/123 original entries preserved. Actual complete pane/service workflow with simulated CAD and real browser markup and PDF generation, separate saved guide reopen, blocked recovery diagnostics and export. Initial diagnostic footer JPEG omission corrected, historical pinned payload test updated. No actual new host run, no visual PDF certification. See [R2C](../checkpoints/2026-12-06_G4D9R2C.md).

## G4D9R2D verification
474/474 Python and 26/26 Chromium in working copy and clean reconstruction. 120 payload checksums, CRC, 81 Python sources parsed, palette JS syntax, 112/123 original entries preserved. Expanded partial inventory, explicit quantity/manual acknowledgment, actual service/bridge and browser regression, exact packaged partial workflow with simulated CAD. Native read-only catalog and scene restoration not qualified. See [R2D](../checkpoints/2026-12-06_G4D9R2D.md).

## G4D9R2E verification
494/494 Python and 28/28 Chromium twice, 126/126 payload hashes, CRC, 82 bundle Python files parsed, 111/123 original entries preserved. Number suggestions, unresolved review, BOM reconciliation, actual palette and packaged branch workflow passed with simulated CAD. Historical embedded candidate rebuilt, inherited archive prefix fixed, disabled-option DOM test corrected; timed-out browser run excluded, full retry and reconstruction passed. No new native run. See [R2E](../checkpoints/2026-12-09_G4D9R2E.md).

## G4D9R2F verification
513/513 Python + 33/33 Chromium twice, 135 payload checksums, CRC, 84 Python source files parsed, 111/123 original bundle files preserved. 1250/2500 synthetic candidates and up to 5000 occurrences, paged review and post-apply list, bulk scope/undo/stale checks, local layout guards and complete simulated authoring workflow. Native scale/layout/restore still unqualified. Three-trial synthetic timings and response sizes in [checkpoint](../checkpoints/2026-12-10_G4D9R2F.md); no human or competitor timings.
