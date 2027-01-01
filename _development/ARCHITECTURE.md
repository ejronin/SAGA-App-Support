# Architecture — working direction

Revision 0.2 | 2027-01-01 | PROPOSED

## Retain and extend
Existing Fusion source has distinct domain models, schema 12 project data, camera serialization/restoration, visual-state transactions, catalog allocation, step duplication, annotation undo/redo, atomic JSON writes, capture verification, a request/response protocol, validation and PDF modules. Preserve proven behavior. Selectively separate responsibilities in the application service, dispatcher and palette JavaScript. Do not change schema version or redesign the palette without Gate 3 review. Separate host-independent guide, catalog, path, markup and publication logic from host-native adapters as capabilities are qualified, preserving schema 12 and native Fusion behavior first. Later Blender adapter consumes the same plain-data contracts where appropriate; qualify Blender object/collection/instance/linked-library semantics and packaging independently. Avoid unnecessary database or cross-platform rewrites. See TOOL_REFERENCES.

## Proposed service boundaries
- Host capability manager (A01): one capability registry, independent SAGA entitlement, runtime availability and explanations.
- Command/state layer (A02): shared by palette, shortcuts and future Stream Deck; main-thread host operations, context validation, structured results and no duplicate execution.
- Persistence (A03): explicit migration and atomic asset/data transactions; keep legacy capture-only steps valid.
- CAD reference/inventory (A04): definition versus occurrence identity, nested assembly context and document provenance; staged reconciliation and missing/ambiguous repair.
- Scene and illustration (A05–A06): camera and visibility snapshots, ordered transforms, temporary tagged graphics, captured assets and optional geometry anchors. Restore touched state on success, failure, cancellation, document switch and shutdown; test interruption recovery.
- Planning/revision (A07–A08): sequence and option dependencies, reusable operations, per-step freshness and review classification.
- UX/publication/assistance (A09-A11): consume one validated publication snapshot for PDF, video, offline guided playback and chapter metadata. Keep host capture on authoritative host thread and bounded encoding/packaging outside it. Optional YouTube upload adapter is separate from local export (C09).
- Quality (A12): versioned contracts, traceable regression suite, baseline comparison, recovery and host-integrity checks.

## Stream Deck
Preserve the frozen authenticated local integration, main-thread dispatch, correlation/deduplication, stale-context rejection, unknown-outcome no-replay, manual-close-only and no Fusion-launch policies. Preserve action identifiers, branding and historical tests. Test B was physically tested; Test C is not physically qualified and must not be installed or bypassed. Save/capture remain protected prototypes; encoders and deployable profiles are pending. Exact approved artwork recovery is a separate resumption prerequisite. Resume against qualified new contracts, not by overwriting modernized source with the frozen bundle. Keep official SDK, per-host authenticated loopback routing, and independent capability/state messages; no runtime MCP. For Blender after its core qualification only.

## Design gates
Gate 3 must define schema/migration, reference resolution, scene lifecycle, command/capability contracts, publication boundary, UX flow and requirement-to-test traceability. Investigate preview APIs separately; no production dependence. The previous markup discard issue requires reproduction; do not mark confirmed solely from old documentation. Resolve Windows/macOS manifest inconsistency before release; no macOS commitment.
