# Gate 3 — Acceptance and test traceability

Revision 0.3 | 2027-01-01 | PROPOSED test plan

Each test family needs executable cases, fixtures, observed results, evidence and owner-reviewed gate disposition. Existing demonstrations do not count as passing these production cases. Offline tests run before a consolidated host session. Critical failures block release; no false pass on unsupported/unknown state. 

| ID | Requirements | Required cases / acceptance | Mode |
|---|---|---|---|
| T01 | A01 D05 | Personal Use, non-Personal, detection error, host restriction, missing API, read-only and offline; independently supported core retained; optional availability/reason matches actual result | Offline + host |
| T02 | A02 D08/D09 | All existing command routes retain behavior; invalid params, stale context, duplicate ID/same and different payload, concurrency, cancellation, unknown outcome, durable success and monotonic state | Offline + host |
| T03 | A03 D06 | Round-trip schema 12 and supported legacy corpus, path preview/IDs/quantities/images/notices equivalence; future schema rejection; original hashes unchanged during upgrade preview | Offline |
| T04 | A03 | Fault injection at asset stage, manifest save, disk full, permission denial, replace/cancel/crash, concurrent writer; recover last committed assets, no broken links; traversal/symlink protection | Offline |
| T05 | A04 | Nested repeated instances, identical names/different definitions, leaf/body/root/subassembly modes, incomplete enumeration; exact ground truth, no double count or manual item loss | Offline + host |
| T06 | A04 | Rename, reparent, duplicate name, delete/recreate, save/reopen/version, linked occurrences; correct target or explicit missing/ambiguous, no silent wrong bind | Host |
| T07 | A05 D07 | Repeated siblings, hidden parent, jointed and linked designs; ordered motion/pivots, perspective/ortho, capture; compare host state before/after, no CAD mutation or non-owned graphic removal | Offline + host |
| T08 | A05 D07 | Error during each scene phase, cancellation, doc switch, close/stop; recovery or explicit blocked state, no false success; interrupted session restoration with owned-state checks | Offline + host |
| T09 | A05/A06 | Capture alpha, actual dimensions, aspect ratio/crop, edges/ghosts, projected anchors, occlusion, moved parts, multiple images; manual fallback; staged recapture preserves old image on error | Offline + host + visual |
| T10 | A07 | Existing linear and single split/suffix behavior, nested groups, shared rejoin, invalid graphs, repeats, choice changes; per-path sequence/counts, tools/consumables/reference semantics | Offline |
| T11 | A08 | One changed component, unrelated revision-ID churn, geometry same volume/different shape, appearance/transform, hidden ancestors, new/removed parts; no false current for unresolved dependencies, reasoned review states | Offline + host |
| T12 | A09 | Guided and direct author paths, existing markup, notices and rubber-band marker, undo/discard, keyboard/focus, small palette and scaling; no forced navigation, actionable errors | Offline + visual + host |
| T13 | A10 D14 | PDF parity, branding, path/BOM, multi-image, long text, layout/preview; PDF-only, video-only, both, optional RichMedia poster/link fallback, Acrobat and browser/mobile reader compatibility, file size, print readability; no extra paid viewer required | Offline + visual |
| T14 | A10 D14 | Offline local player: valid chapter/step seek, auto-pause/continue/replay, continuous mode, branch navigation, keyboard/mobile, escaping and packaged assets without remote calls | Offline browser |
| T15 | A10 D14 | Timeline/frame accuracy, per-guide/section/variant export and chapter timing, 00:00/3/10-second YouTube rules, missing/failed encoder, CPU/GPU capability and equivalent visual quality, disk cap, cancellation/crash cleanup, playable output, license | Offline + host |
| T16 | A10/A11 D06/D14 | Explicit opt-in geometry/external scope, no hidden upload; browser handoff and qualified OAuth/resumable video publication: correct channel, metadata/audience/visibility, consent, revoke, failure/cancel/duplicate prevention, returned ID and processing; no model/source disclosure | Offline + host + authorized private test if in scope |
| T17 | A02/A09 D09 | 139 frozen tests reproduced; modern adapter tests, native/manual-close-only, no launch/replay, authentication, stale states, hardware cases, approved art and no mandatory device | Offline + hardware after resume approval |
| T18 | A12 D10/D15 | B01–B08 same-version matched fixtures, grade output fidelity, dependencies/cost and resource footprint; no inferred failure or invented superiority | Offline + host |
| T19 | A01/A12 D05 | Actual Personal Use and legitimate commercial sessions, trial/downgrade preservation and optional enhancements; test permitted environments without asking owner to upgrade by default | Host |
| T20 | A12 D03/D04/D13/D16 | Installer upgrade/rollback, manifests/platform, entitlement/trial, third-party notices, backup, compact receipts, docs scope and accurate Marketplace/website claims; no premature release claims | Offline + host + review |

## Consolidated host test plan
Use disposable fixtures and authorized copies only. Next integrated session should cover T06–T09 and T11 together where practical, plus representative performance; saved-document and linked tests require explicit consent before cloud creation. Reuse script location when appropriate. Do not repeat unchanged passing probes unless regression relevance. Later candidate session covers full workflow, Personal Use and separate legitimate commercial environment. Stream Deck installation only after resumption and physical qualification approval. Gate 1 timings/projection remain bounded.

## Evidence protocol
Record application and host versions, test ID, fixture ID/hash, environment, commands, expected/actual, status, limits and evidence hash. Status: PASS, FAIL, REVIEW, BLOCKED, NOT RUN, NOT APPLICABLE (reason required). Keep raw output outside public Git; publish selected summaries only. Record exact gate exit and any approved deferral. No source or workstation identifiers in this repository.

## Cross-cutting regression extension (2026-12-06)
T05/T07/T09/T10/T12: combine a multiple-item step, multi-target scene, alternative configuration paths, common final step, save/reopen and image recapture. Verify unchanged IDs, membership, numbering, allocations, other-branch assets and original project. No user-facing mode switch required for multiple targets. Include common steps with variant-specific illustration needs, repeated parts and group movement without double allocation. Verify mutually exclusive paths independently (one part on A or B consumes one per build, not two); distinguish per-path BOM and optional procurement totals. G4D6 combined probe passed for preservation; G4-R04 remains open for allocation validation. No complete production qualification claimed.

## Integrated authoring sequence (owner-approved, 2026-12-06)
Qualify using saved realistic disposable guide: reviewed CAD catalog, explicit actual part assignment and instruction paths, shared ordinary capture, guide Save, prepared illustration review/acceptance, remaining captures, markup, validation, PDF, verified reopen. Test order is a qualification fixture requirement only. Verify capture remains independent of instructional completeness and BOM assignments in product behavior. Preserve prior saved guide on native failure. Record actual failed native restoration categories separately from instruction validation; do not force or bypass owned reversals. R2C end-to-end offline/browser passed, actual Fusion restoration remains open. No claim of complete release qualification.

## Mixed-hierarchy catalog review (2026-12-06)
Include local repeated/multi-body components, parent own geometry, root bodies, reference/virtual components, hidden, readable linked/derived/configured and failed metadata reads; preserve readable siblings. Explicitly acknowledge incomplete inventory, permit reviewed additions/matches with manual quantities and enforce stale tickets. Do not relax scene reference qualification. Test actual read-only design and selectable body/subassembly modes when implemented. R2D partial inventory workflow passed offline, native qualification remains open.

## Identification regression extension (2026-12-08)
Test custom part sequence with reserved unresolved candidates and stable existing identifiers; imported purchased component with exact supplier number and two confirmed interchangeable copies (one row, qty 2 on a single path); standard hardware with multiple identical copies (one row, no generated serials), different lengths/pitches/grades (distinct rows), missing/ambiguous specifications (review, no silent merge), and preserved existing author numbers. Verify manufacturer and distributor identifiers are not conflated, ordinary BOM import and per-path consumption retained, shared subassembly usage and handed custom parts distinguished. Proposed tests, not executed qualification.

## R2E verification (2026-12-09)
Offline tests passed for sequence width, generated defaults and meaningful numbers, unknown quantity review, unnumbered hardware, supplier P/N duplicate source rows, distinct screw sizes, ambiguous import rejection, allocation protection and saved branch guide. Alternate identifiers preserved in notes, not structured dual fields. Shared subassembly location aliases, persistent identity ledger and complete actual native workflow remain open. [R2E](../checkpoints/2026-12-09_G4D9R2E.md).

## Large-catalog scale and workspace extension (2026-12-09)
Proposed tests: 1,250 and 2,500 distinct candidates, repeated occurrences, long identifiers, chunked transfer, search/filter/group/bulk review, explicit exception handling, stale tickets, cancellation, exact commit/readback and responsive compact/expanded layout; no silent truncation or lost edits. Actual installed palette resizing, edge docking availability and state continuity require native test. Targets not measured capacity claims. Preserve one-step normal capture and complete authoring sequence; previous restoration remains unqualified.

## R2F verification (2026-12-10)
1250 and 2500 synthetic distinct candidates, up to 5000 occurrences, bounded 50-row review, path search, filters, bulk and per-row corrections, cancel, stale checks, exact save/readback, compact/expanded mock state continuity and pending-scene layout protection passed offline. Actual native layout, response transport, larger representative assemblies, full hierarchy controls and comparative author effort remain open. Prior restoration unresolved. [R2F](../checkpoints/2026-12-10_G4D9R2F.md).
