# Engineering checkpoint register

Established by owner direction, 2026-12-05. This directory is explicitly excluded from the deployed Jekyll website and is not linked from customer navigation. The repository itself is public; this is not a private archive.

Record a new immutable checkpoint for each meaningful implementation or qualification boundary. A failed checkpoint is also a record. Include the prior Git revision and checkpoint, requirement/contract IDs, artifact filename and SHA-256, original baseline identity, file inventory, test results, known defects, scope limitations, exact reconstruction instructions and next action. Correct historical records via a new dated entry or Git revision; do not silently relabel a failed test or replace a baseline. Use the Git commit history for the document timeline.

Under D13, do not commit proprietary source, binary checkpoint packages containing source, installers, raw evidence, credentials or customer data. Keep those artifacts in controlled storage; their hashes and selected non-sensitive inventories are recorded here. A manifest is not a backup of its payload. Recovery requires the referenced original archive and checkpoint artifact, not Git alone. Do not use GitHub releases or attachments to bypass this boundary.

| Checkpoint | Disposition | Record |
|---|---|---|
| G4A | Offline capability and command foundation; 38 cases passed | [G4A](2026-12-05_G4A.md) |
| G4B | Offline persistence prototype and route classification; 66 cases passed, one case reproduces a known defect | [G4B](2026-12-05_G4B.md) |
| G4C1 | Service asset lifecycle and opt-in transaction integration; 114 cases passed | [G4C1](2026-12-05_G4C1.md) |
| G4C2 | Deferred command lifecycle and host context adapter; 139 cases passed | [G4C2](2026-12-05_G4C2.md) |
| G4C3 | Native Save pilot and reviewed migration copy; 171 cases passed | [G4C3](2026-12-05_G4C3.md) |
| G4D1 | CAD inventory, contextual references and reversible scene pilot; 201 offline cases passed | [G4D1](2026-12-05_G4D1.md) |
| G4D1 runtime | Six automatic passes, visual review accepted, three deferred | [Runtime](2026-12-05_G4D1_RUNTIME.md) |
| G4D2 | CAD-to-catalog review foundation; 219 offline cases passed | [G4D2](2026-12-05_G4D2.md) |
| G4D3 | Catalog service and native palette pilot; 250 Python + 8 browser cases passed | [G4D3](2026-12-05_G4D3.md) |
| G4D4 | Saved-version reference foundation; 266 offline cases passed; actual reopen required | [G4D4](2026-12-05_G4D4.md) |
| G4D4 runtime | Eight automatic passes; four nested saved references recovered; visual review accepted | [Runtime](2026-12-05_G4D4_RUNTIME.md) |
| G4D5 | Experimental scene copy, capture coordinator and provenance; 305 offline cases passed | [G4D5](2026-12-05_G4D5.md) |
| G4D5 runtime | Three automatic passes; native scene pipeline visual review accepted; zero failures | [Runtime](2026-12-05_G4D5_RUNTIME.md) |
| G4D6 | Multiple styled targets, PNG integrity and insertion cues; 336 offline cases passed | [G4D6](2026-12-05_G4D6.md) |
| G4D6 runtime | Three automatic passes, two styled targets and restoration demonstrated; combined branch regression passed; allocation issue G4-R04 open | [Runtime](2026-12-06_G4D6_RUNTIME.md) |
| G4D7 | Configuration-aware allocations and combined scene regression; 350 Python + 10 browser cases passed | [G4D7](2026-12-06_G4D7.md) |
| G4D8 | Scene authoring draft session and temporary native palette pilot; 384 Python + 13 browser cases passed; native evidence required | [G4D8](2026-12-06_G4D8.md) |
| G4D8 runtime | Native communication observed; selection rejected, zero captures; incomplete / review required | [Runtime](2026-12-06_G4D8_RUNTIME.md) |
| G4D9 | Original-pane prepared capture and actionable selection diagnostics; 410 Python + 18 browser cases passed | [G4D9](2026-12-06_G4D9.md) |
| G4D9 runtime | Three identical incomplete attempts; startup ping only; blank pane | [Runtime](2026-12-06_G4D9_RUNTIME.md) |
| G4D9R1 | Startup harness correction; 414 Python + 20 browser cases passed; native paint unqualified | [G4D9R1](2026-12-06_G4D9R1.md) |
| G4D9R1 runtime | Native startup and visible pane passed; capture not executed | [Runtime](2026-12-06_G4D9R1_RUNTIME.md) |
| G4D9R2A | Interim multi-body component preparation; 418 Python + 20 browser cases passed; broader explode workflow open | [G4D9R2A](2026-12-06_G4D9R2A.md) |
| G4D9R1 subsequent capture | Selection passed intermittently; capture failed; zero saved images | [Runtime](2026-12-06_G4D9R1_CAPTURE_ATTEMPT.md) |
| G4D9R2B | Hierarchy groups, rendered review and normal capture route; 444 Python + 23 browser cases passed | [G4D9R2B](2026-12-06_G4D9R2B.md) |
| G4D9R2B runtime | Ordinary capture passed, four hierarchy groups; restoration unresolved, zero saved images | [Runtime](2026-12-06_G4D9R2B_RUNTIME.md) |
| G4D9R2C | Restoration diagnostics and complete authoring-workflow pilot; 456 Python + 25 browser cases passed | [G4D9R2C](2026-12-06_G4D9R2C.md) |
| G4D9R2C runtime | Three catalog reviews, no apply/capture; one finalization failure | [Runtime](2026-12-06_G4D9R2C_RUNTIME.md) |
| G4D9R2D | Expanded reviewed partial inventory; 474 Python + 26 browser cases passed twice | [G4D9R2D](2026-12-06_G4D9R2D.md) |
| G4D9R2D runtime | Native partial catalog apply passed; no Save or scene operation | [Runtime](2026-12-09_G4D9R2D_RUNTIME.md) |
| G4D9R2E | Actionable unresolved review, numbering and BOM reconciliation; 494 Python + 28 browser cases passed twice | [G4D9R2E](2026-12-09_G4D9R2E.md) |
| G4D9R2E runtime | 250-row cap blocked large review; 62 candidates read on second model, one draft item added; scale/UX review open | [Runtime](2026-12-09_G4D9R2E_RUNTIME.md) |
| G4D9R2F | Paged inventory, filtered bulk, workspace layout; 513 Python + 33 browser cases passed twice, 2500 synthetic candidates | [G4D9R2F](2026-12-10_G4D9R2F.md) |

Current status and engineering direction: [baseline](../_development/BASELINE.md), [development status](../_development/DEVELOPMENT_STATUS.md). No new public release or workstation intervention is authorized by a checkpoint record.
