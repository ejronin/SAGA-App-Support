# Modernization requirements

Revision 0.2 | 2027-01-01 | PROPOSED detailed scope

These are candidate capability groups for Gate 3 specification, not approved shipping commitments. Retain existing functionality and capture-only workflows. All groups inherit D01-D16. Feasibility, priority, architecture and acceptance tests must be reviewed before implementation.

| ID | Capability group | Target outcomes |
|---|---|---|
| A01 | Host capability manager | Detect host/license context, API version, document state and actual optional capability; same availability state for UI and external controls. Unknown must not disable independent core functions. |
| A02 | Command and state | Stable identifiers, typed inputs/results, context, availability/reason, progress, cancellation, durable completion, failure/unknown handling and safe main-thread host dispatch. |
| A03 | Persistence and migration | Versioned migrations, atomic saves, recovery, undo/redo, backup and transactional discard. No fabricated CAD references in legacy steps. |
| A04 | CAD inventory and references | Document binding, component/occurrence identity, explicit body policy, deterministic resolution and author repair. Native inventory import, staged BOM reconciliation, manual items retained, visual parts inventory. |
| A05 | Instructional scenes | Persistent per-step camera, visibility, display overrides, ordered motion, capture settings and provenance; nondestructive graphics, ghosting/highlighting/isolation, automatic framing, recapture and exact host restoration. |
| A06 | Technical illustration | Chained translations/rotations, insertion and alignment cues, geometry-linked markup with image fallback, detail insets, multiple images, before/after and correct/incorrect views; investigate cutaways. |
| A07 | Assembly planning | Create step from selection, group suggestions, reusable/repeated subassemblies, bulk edits, nested options and rejoining paths, variant-aware quantities, author-approved sequencing. |
| A08 | Revision intelligence | Dependency-specific capture provenance, qualified geometry/appearance/transform signatures, missing reference handling and review states; revision IDs are hints, not proof. |
| A09 | Authoring UX | Preserve guided and direct workflows, reduce redundant transitions, contextual controls, presets, continuous validation, targeted repair, first-run sample, shortcuts and eventual Stream Deck support. |
| A10 | Publication | Branded PDF, video or both, optional video-enhanced PDF with static fallback, layout presets/preview, offline HTML, visual BOM and distribution package, guided playback/chapters and explicit optional YouTube publication; conditional interactive 3D/multilingual. See C09. |
| A11 | Optional assistance | Deterministic automation first; optional drafting, terminology, sequencing suggestions and translation with explicit permission/data controls. |
| A12 | Quality and release | Migration, rollback, baseline regression, cross-license runtime qualification, performance, comparative usability, package and Marketplace accuracy. |

Do not infer mechanically correct or collision-free assembly sequences from geometry alone. No geometry export or external AI transmission by default. Paid-host enhancements must not replace the Personal Use core. The author retains control over instructional and engineering content.
