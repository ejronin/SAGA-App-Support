# Gate 2 — Competitive assessment and benchmark design

Revision 0.3 | 2027-01-01 | Source assessment expanded; comparative runtime pending

## Reference baseline
BuildBook v1.0.0, tag resolved to commit [3882a84](https://github.com/RobotsMadeSimple/BuildBook/tree/3882a84b92f2c864bf84fdb8078800e0a0bf0a2b). Reopened the eight modules below at that tag on 2026-12-05. Earlier SAGA source audit and local Fusion runtime evidence are in BASELINE and QUALIFICATION. This is a bounded source comparison, not a claim about either application's runtime usability or market share. No competitor code incorporated. 

| Upstream module | Observed approach | SAGA design implication |
|---|---|---|
| model.py | Design-embedded manual, sections, step occurrence refs, saved cameras, ordered explosions, repeats and migration | Retain independent project ownership; add optional durable scene model and reusable operations |
| refs.py | Occurrence path first, entity token fallback; optional body splitting | Use document/occurrence context and reject ambiguous identity, even if a reused path resolves |
| scene.py | Display-mesh custom graphics, selective native visibility changes, descendants redrawn when ancestor hidden, owned graphics cleanup | Explicit effective visibility, bounded restoration journal, independently qualified edge styling and failure recovery |
| freshness.py | Global design revision/position hash plus step/look data | Dependency-specific review classification; qualify signatures and account for occlusion and ancestor state |
| timeline.py | Host-independent timeline and camera interpolation | Deterministic motion evaluator with explicit coordinate spaces and camera validity; separate playback and export |
| animate.py | Main-thread event-driven preview, frame export, FFmpeg if installed | Local export pipeline with encoder availability, redistribution review and frame-sequence fallback |
| manual_pdf.py | Cover, sections, flowing steps, notes, vector annotations, parts tables | Preserve existing catalog, notices, configurations, revision/branding; expand layout and output formats |
| mcp_tools.py | Read/capture tools, opt-in editing, main-thread dispatch | One command service; optional explicitly scoped external automation after core qualification |

SAGA schema 12 already contains optional common suffix phase, configuration IDs, final-step sets, and normalization. Preserve actual supported behavior rather than treating documentation limits as the complete implementation. No assertion that all candidate features are unique or superior.

## Additional candidate baselines and fair comparison (D15)
- Fusion: [BuildBook v1.0.0 at pinned commit](https://github.com/RobotsMadeSimple/BuildBook/tree/3882a84b92f2c864bf84fdb8078800e0a0bf0a2b), MIT/free, documented ordered explosions, trails, saved cameras, local PDF, separate or full/section video and reverse playback; FFmpeg user-supplied/discovered, inspected software encoding configuration. [Cadasio pricing](https://www.cadasio.com/pricing) and [customer case studies](https://www.cadasio.com/customers): mature cloud service, recurring tiers, interactive 3D and PDF/video. Pin actual edition, price/date, dependencies and limits.
- Blender later: [StepBook](https://superhivemarket.com/products/stepbook) and [StepView](https://superhivemarket.com/products/stepview), published product features and version/edition snapshots; their outputs are not identical. Evaluate only once SAGA Blender is qualified; verify licenses, actual requirements and output capabilities.
- Reused occurrence path, restoration failure and changed later step membership with current view context are adversarial fixtures for both products, not verified native competitor defects. Source reading is diagnostic, never source incorporation or exploitation. Avoid implying abandoned support, licensing cost or storage fees without evidence. Compare extra software, network/cloud account, install size, CPU/GPU, temporary storage, encoding and time-to-finished output at matched visual quality. Reviews/stars are adoption proxies, not customer counts.
- Named comparison uses currently shipped versions with dated evidence, distinct documentation vs measured results, explicit unknowns, current competitor wins and honest updates when releases change. 'Why SAGA?' business-model discussion does not name or disparage rivals; see BRAND_NOTES. No live copy changes in engineering qualification.

## Controlled comparative protocol (PROPOSED)
Use authorized identical input geometry and independently stored project copies. Pin both applications, Fusion build/license, hardware, viewport, display settings and output settings. Test each application independently; do not overlay bundles. Record machine/host version privately with evidence. No installation or account change requested now.

| ID | Fixture | Required outputs and measurements |
|---|---|---|
| B01 | Small 6–10-part assembly, three specified operations | Equivalent labeled manual; time to first publish, commands, corrections, completeness |
| B02 | Repeated fasteners + two identical subassemblies | Ground-truth occurrence/definition counts; repeat operations; no double counting |
| B03 | Nested assembly with restricted visibility and joints | Exploded illustrations from agreed viewpoints; alignment, readable edges, actual before/after host state |
| B04 | Two option groups, shared steps and rejoin, non-CAD consumables | Correct path ordering and per-variant quantities; explicitly record unsupported requirements |
| B05 | Revision of one component, rename another, replace third | Retained instructions, missing/ambiguous references, affected/unaffected scene review and repair time |
| B06 | Larger repeated and complex geometry, linked assembly if permitted | Inventory/capture latency, scene-switch time, p50/p95 latency, peak memory, failure/cancellation behavior |
| B07 | Export and interruption | Readable PDF, available additional outputs, matched video scope/quality, temporary and final file size, render vs encode time, artifact integrity, interrupted write/capture recovery |
| B08 | First-time author and experienced author | Time, errors, completion rate and observed usability issues; report participant count and learning order |

Use the same defined completion checklist for common features, and a separate differentiator checklist for features that one product lacks. Do not treat unsupported competitor features as failed timed trials; show coverage separately. Record active author time and machine wait time, with same fixture and no hidden preparation advantage. Warm-up and practice separately, counterbalance application order where possible, repeat experienced-user timings at least three times, and report median/range. A one-person run is a pilot, not a market-level conclusion. Exclude crashes from successful completion timing but record them in failure counts.

Proposed targets: sample guide under five minutes after opening provided fixture, at least 40% median author-time reduction versus SAGA 1.0.1 on B01/B02 combined for equivalent finished outputs, exact supported BOM counts, no committed data loss or unauthorized CAD change. Compare BuildBook separately without presuming a winning result. For an output quality rubric use legibility, assembly clarity, BOM integrity, instruction completeness, consistency and publication defects; retain annotated evidence and equal scoring criteria. Establish baseline before claiming savings. 

## Disposition
Source review and benchmark protocol are complete for Gate 2 planning. Live comparison is deferred to integrated qualification to avoid another workstation session solely for competitor testing. No measured superiority established. Gate 3 design can proceed based on SAGA's demonstrated host feasibility and identified functional gaps.
