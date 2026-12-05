# Gate 4A — Isolated foundation and design review

Revision 0.3 | 2026-12-05 | Offline checkpoint passed; integration open

## Authority and review
Owner approved proceeding from the Gate 3 specification and engineering priorities in revision 91bbd744ef0e7d7d8bb3dd68b11ed48e93ef6259. This is approval of development direction, not release certification, a final public version, or permission to resume Stream Deck. All D01–D13 remain in force. Reviewed the shipping Fusion dispatcher, protocol, repository and schema-12 domain models plus frozen Test C integration documentation and dispatch code. Gate 3 is accepted for foundation implementation; detailed dependent designs remain subject to review.

## Implementation ordering
1. G4A: isolated pure capability registry and command lifecycle, shipping schema regression fixtures.
2. G4B: transactional persistence and migration preview, legacy route mapping and completion semantics. Preserve all 45 existing routes and existing entitlement/authoring safeguards. Distinguish capture acceptance from completed capture. Annotation transfer and polling require their own size/retention policy, not blanket application of a small command ledger.
3. G4C: actual host adapter, context/state integration and asynchronous completion. Qualify isolated operations before modifying the production routing path. Keep transport authentication independent.
4. G4D: CAD identity and scene lifecycle infrastructure; verify recovery and host integrity.
5. Review Gate 4 exit and qualify contracts before resuming Stream Deck or enabling new remote actions. Feature implementation follows the master specification.

The order above is an engineering sequencing decision, not a new public release split.

## Delivered in isolated working copy
| Contract | Delivered | Not yet delivered |
|---|---|---|
| C01 | Pure Personal/Other/Unknown detection from injected reader; independent entitlement and host checks; immutable revisioned capability snapshots | Actual host adapter, authoritative availability inputs, live UI/state subscriptions |
| C02 | Registry and bounded session ledger; JSON validation, duplicate and conflicting ID checks, monotonic context, owner-thread dispatch, availability recheck, queued cancellation, uncertain outcome containment | Real transport/authentication, async completion, durable effect verification, recovery, full legacy command migration, external state adapter |
| C03 | Expanded regression fixtures using actual shipping repository and domain models | New transaction/migration implementation, real historical projects, asset integrity and concurrency tests |

No original bundle file was replaced. Four new Python source files and two test modules are in the isolated checkpoint. The synchronous command prototype accepts a verified completion flag from an executor; it does not by itself verify durable completion. Thread ownership is simulated, not proof of Fusion main-thread behavior. No candidate installation or new remote commands. Existing schema remains 12. No changes to entitlement or public release version.

## Verified results
- 38 new unittest cases passed: 30 isolated capability/command/route cases and 8 shipping repository/domain cases (including twelve synthetic schema-version subcases).
- Covered independent core availability, unknown/restricted host, immutable snapshots, duplicate suppression, stale context, validation, bounded ledger, cancellation, unknown outcomes, owner-thread execution, shutdown, and route inventory.
- Shipping checks: full schema-12 roundtrip, branch paths/shared suffix and numbering, exact fractional consumables, rubber-band marker, synthetic schema 1–12, snake-case legacy v1, future/malformed schema rejection, replacement failure preserving original.
- 123 original installed archive entries remained byte-identical; all 53 working-bundle Python sources parsed (49 original + 4 added).
- Frozen Test C independently re-run: 60 + 18 Python, 29 + 32 JavaScript, 139/139. 195/195 handoff checksums verified after execution.
- Clean extraction + checkpoint overlay independently reproduced all 38 new tests. Host-independent Python 3.13.5 / Node 22.16.0. No actual Fusion or hardware execution.

## Newly reproduced storage defects
| ID | Observation | Disposition |
|---|---|---|
| G4-R01 | Injected JSON write failure leaves a temporary file; original manifest preserved | Fix and test cleanup across serialization, flush, replace and cancellation |
| G4-R02 | Boolean schemaVersion true accepted as numeric schema 1 | Strict version type validation at migration boundary; test valid legacy forms and reject malformed versions |

Neither defect was silently fixed in the original source. Real legacy project samples, assets and interruption behavior remain open.

## Artifact and provenance
Private working checkpoint: SAGA_Fusion_Gate4A_Engineering_Checkpoint.zip
SHA-256: 65b143bffaf16e659c804f9e8010bb7aba181faeb05df6103bc5fb0235a62751
18,447 bytes; 13 payload files plus SHA256SUMS.txt; archive and per-file checksums verified. Overlay requires original installed SAGA.bundle.zip (hash in BASELINE). Includes source additions, tests, reproduction instructions and local test logs. Artifact retained separately in project conversation; not uploaded to public Git. This is not an installer or a release candidate.

Next: G4B and G4C as above, then consolidated host testing when necessary. No workstation intervention now. Stream Deck remains frozen.