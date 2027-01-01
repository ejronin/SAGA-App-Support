# Gate 3 — Master engineering specification

Revision 0.4 | 2027-01-01 | OWNER-APPROVED development direction; not a shipping commitment

Authority: BASELINE, D01–D16, A01–A12. Fusion 1.5 target first; Blender subsequent, Stream Deck D09. Preserve local projects and current entitlement, independent of host license. No code or sensitive implementation assets belong in this public Git working set. Full contracts are in TECHNICAL_CONTRACTS; test IDs in ACCEPTANCE_MATRIX.

## Product design
The core workflow is **select or import → plan → prepare scene → capture/illustrate → review → publish**. The existing capture-only workflow remains available for CAD bodies with uncertain references, imported photos, or authors who prefer manual preparation. Do not force creation of a complete assembly plan or imported catalog before first capture. Preserve parts, instructions, notices, annotation styles, customer branding, product/manual revisions and configuration meaning.

### Release priorities
P0 = foundational and parity target; P1 = proposed differentiating features, dependent on P0; P2 = conditional feasibility and release-scope review. These tiers sequence implementation, not separate public release numbers. No automatic feature deletion if P2 cannot qualify; record disposition and seek owner approval for changes in agreed scope.

| Group | Priority | Required behavior |
|---|---|---|
| A01 | P0 | Adaptive host capability state; core functions do not depend on a commercial host license. Distinguish unknown, unsupported, host restriction, unavailable context and SAGA entitlement. |
| A02 | P0 | Command registry, shared validation/results/state; stable existing UI protocol adapter and future Stream Deck adapter. No automatic replay of uncertain effects. |
| A03 | P0 | Explicit migration from supported legacy formats and schema 12, transactional data/assets, undo/discard, recovery; no change to originals before validated upgrade. |
| A04 | P0 | Native CAD inventory and preview/accept BOM reconciliation; definitions vs occurrences; optional explicit body counting; stable IDs and repair. |
| A05 | P0 | Optional saved step scene, camera/visibility/presentation, independent occurrence motion, exact restoration and batch recapture. |
| A06 | P0/P1 | P0 ordered translate/rotate, trail/alignment, highlights/ghosts, anchors and manual fallback. P1 multi-image, detail inset, before/after, correct/incorrect, visual inventory. P2 section/cutaway rendering pending host and clarity tests. |
| A07 | P0/P1 | P0 selection-to-step, reuse/duplicate, simple grouping, preserve existing paths. P1 structured nested alternatives, rejoin, repeats and variant-aware allocations; author approves suggested sequence. |
| A08 | P1 | Step/illustration-specific dependency review, reference repair, change report, selective recapture. Never infer equivalence from a revision token or volume alone. |
| A09 | P0/P1 | P0 existing controls, clear readiness, progressive disclosure, bulk editing, keyboard access, guided sample, undo/discard. P1 reviewed contextual workflow and external controls after contract qualification. |
| A10 | P0/P1/P2 | P0 preserve PDF/BOM. P1 PDF presets/preview, local HTML, visual inventory, optional video and guided playback, independent PDF/video/both export and YouTube chapter metadata. P2 video-enhanced PDF, direct opt-in publication, geometry viewer, advanced layout and languages subject to qualification. See C09 and T13–T16. |
| A11 | P2 | Optional author-controlled drafting/translation/review. No mandatory external provider, automatic data upload or unsupported assembly correctness claim. |
| A12 | P0 | Reproducible builds, regression/migration, host restoration, Personal Use/commercial qualification, evidence and accurate release claims. |

## Authoring workflow and interaction requirements
- Entry: open existing project or quick-create with explicit defaults for nonessential metadata. Keep current project identity and save location behavior; ask before binding a different design. If no design is open, retain independent editing/publication where existing assets suffice and authorization permits.
- Plan: component tree with selection and count preview; choose leaf/subassembly/body interpretation; reconcile rather than overwrite catalog. Use existing manual item categories and allocation meanings. Proposed steps are draft until accepted. No inferred fastener torque, material compatibility or safe sequence without author input.
- Build: visible step list with readiness, selected path, current instructions, parts and actions; guide inexperienced authors through existing Details/Image/Markup concepts while allowing experienced users direct access. Avoid permanent takeover of Fusion workspace or forced docking. Preserve viewport navigation and existing shortcuts. Establish final layout after palette-size/runtime review.
- Scene: explicit enter/restore/exit, visibility modes, camera and motion controls, previews; move graphics not CAD. Manual capture option available. Scene save and image capture are distinct operations; committed capture remains valid until replacement is committed.
- Illustration: edit existing markup or create geometry-anchored markup; clearly distinguish draft changes from saved content. Multiple images are separately identifiable and ordered; each may have a scene/capture and annotations. Undo/redo and discard must not delete the last committed image. Preserve warnings, notices, markers including rubber bands and quantity semantics.
- Review: continuous nonblocking readiness, grouped errors vs warnings vs review-required; select issue to navigate to relevant step/item. Author can acknowledge advisory issues with reason, but cannot silently publish unresolved required data. Recompute final path steps and totals from resolved path.
- Publish: immutable validated snapshot, format selection PDF (static or optional video-enhanced), video, or both; offline HTML and chapter/guide scope. Author controls video length/holds, labels, step replay/pause, quality and destination. YouTube-ready metadata and optional channel publication follow C09. Explicit recapture only when needed. No silent geometry distribution. Report success only after outputs are verified.

## Design controls
Keep Fusion's supported API and main-thread access separated from pure domain/publishing logic. Reuse actual schema-12 models and adapters until migration is designed; do not reserve a schema number until implementation review. No mandatory cloud, paid workspace or preview API for core. Use standard host APIs with permitted independent fallback, not bypasses. Maintain captured image assets for offline project editing even if host references break. 

## Release criteria
All P0 and owner-approved release scope must satisfy ACCEPTANCE_MATRIX; P1/P2 must have qualified implementation or explicit reviewed deferral. Prioritize robust geometry-first authoring and maintenance over feature count. Benchmark with common fixtures. Final UI, encoder choice, rich-media compatibility, upload integration/support policy, host-version range and schema are open design decisions. Claims and Marketplace remain tied to qualified shipping behavior; website identity edition 2.0 is separate from app 1.5.

## Review disposition
Owner approved proceeding on 2026-12-05 from Git revision 91bbd744. Foundation implementation authorized; individual technical designs, feasibility-dependent scope and release claims remain subject to qualification and change control. See GATE4A_FOUNDATION.md. No public version lock or Stream Deck resumption authorized.

## Multi-part steps and branch compatibility — clarification (2026-12-06)
One user-facing step workflow regardless of selected component count. A step can allocate several items and quantities, include non-CAD consumables/tools, and depict independently or jointly moved components. Internal scene representation is selected automatically; no special user-facing multi-target project format. Motion/illustration does not create steps or consume parts. Retain manual capture, existing configuration membership, numbering, shared prefix/suffix and final-step semantics. Future multiple illustrations and variant-specific scenes for shared steps must be explicitly associated with the applicable path(s); never silently depict the wrong variant. Distinguish path-specific physical consumption, reference/tool callouts and optional all-options procurement totals. Nested alternatives and additional rejoins remain planned, not implemented. See G4-R04 in G4D6 runtime record. Current prototype one primary scene/image per step and 24 visible local leaf targets maximum; not a shipping limit.

## Working pane continuity (2026-12-06)
Retain the existing SAGA pane as the normal authoring surface. Integrate CAD selection/catalog and optional scene preparation within the existing project/parts/steps/markup/validation/publication flow, preserve normal capture and familiar Save/Discard and configuration behavior. Temporary engineering palettes are test harnesses, not proposed production replacements. Significant UX departure requires owner review. User-facing testing must state the intended action, expected visible result and required feedback; do not ask the owner to interpret undocumented diagnostic state.

## Exploded-view hierarchy and workspace clarification (2026-12-06)
User requires intuitive exploded views regardless of CAD hierarchy: whole assembly, subassemblies, components (including multiple bodies), individual bodies and explicit mixed selections. Support group and individual movement, automatic reviewed spread, fixed reference parts, visible preview, framing, reset and capture; avoid duplicate effects from overlapping targets. Preserve CAD state and distinguish illustrated geometry from BOM quantities. Existing working pane remains normal authoring surface; optional enlarged/focused scene editing is proposed, not a mandatory replacement. Current Fusion API supports toolbar tabs, resizable palettes and existing viewport controls, not arbitrary custom document-type/native viewport creation. A separate local renderer is a possible future design option subject to qualification and owner review, not approved scope change. Normal capture must work independently. No assumption that automatic visual spread computes correct mechanical assembly order.

## CAD inventory inclusiveness (owner-approved, 2026-12-06)
Separate BOM observation/review from eligibility for nonmutating scene operations. Read-only catalog extraction should not require editable design. Do not equate an incomplete automatic count with an invalid model. Offer root geometry, parent-owned geometry, multi-body components, subassembly/body counting options, hidden and readable linked/derived/configured observations with explicit inclusion/exclusion and manual author reconciliation. Meaningful component name primary; part number secondary. Never infer physical quantities solely from body counts or merge ambiguous definitions. Do not adopt incomplete totals automatically. R2D implements first reviewed partial path; general body/subassembly scope and actual read-only qualification remain open.

## Part numbering and assembly location (2026-12-07)
Owner feedback calls for readable editable generated model/hardware identifiers, sequence width based on inventory, and subassembly-aware part use labels. Unresolved CAD candidates must be actionable in review. See [part identification design](PART_IDENTIFICATION_DESIGN.md) for proposed detailed semantics, distinction between catalog identity and placement, and outstanding decisions. No implementation or native qualification claimed.

## Part numbering refinement (2026-12-08)
Owner clarified that sequential generated part numbers are primarily for custom printed/manufactured/modeled designs, not individual copies, standard fasteners or purchased commercial items. Preserve genuine manufacturer and distributor identifiers from BOM imports, aggregate confirmed identical parts by quantity per applicable path, and distinguish hardware by type and complete relevant specification rather than forced sequence. Internal accounting IDs remain stable for all rows. This supersedes the proposed hardware-family sequential default; see PART_IDENTIFICATION_DESIGN.md. No source implementation claimed.

## Large-assembly review and workspace (2026-12-09)
Owner reports models exceeding 1,250 parts and confusing narrow row-by-row inventory review. Proposed: hierarchy-aware compact table, reviewed bulk inclusion of eligible rows, clear exception counts, explicit unresolved/excluded decisions, paging/chunked transfer and stable review state; preserve original pane and offer optional widened or floating workspace sharing the same project session. No automatic quantity adoption from incomplete inventory, no arbitrary native document tab or independent renderer assumed. Final UX and capacity subject to qualification. [Runtime record](../checkpoints/2026-12-09_G4D9R2E_RUNTIME.md).

## Large-review implementation boundary (2026-12-10)
R2F implements compact paginated review, filtered bulk, exceptions and same-session optional layout modes. Path search but no collapsible hierarchy or persistent locations yet. Full snapshot transport still outstanding. Pilot ceiling 10000, tested 2500 synthetic; not shipping maximum. Real host and competitive benchmark still open. See [R2F](../checkpoints/2026-12-10_G4D9R2F.md).
