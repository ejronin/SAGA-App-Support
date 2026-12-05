# Engineering change control

Revision 0.2 | 2026-12-05

Start each assignment with BASELINE.md, current Git revision, relevant decision and requirement IDs, approved source baseline and task evidence. Do not substitute old handoffs or silently expand scope.

- Owner approval required to alter locked decisions, remove existing functionality, widen scope, authorize release or resume frozen Stream Deck work.
- Record proposed architecture changes, rationale, alternatives, affected requirement IDs, compatibility and testing before implementation.
- Record Autodesk limitations as observed evidence with environment and scope; do not equate API failures with licensing restrictions without evidence.
- Keep one current record set. Use Git history for revisions rather than multiplying handoff ZIPs. Each gate records evidence, limits, acceptance decision and next action.
- At every meaningful engineering checkpoint append a milestone record to [checkpoints](../checkpoints/README.md), including parent Git revision, artifact SHA-256, inventory, tests, limitations and reconstruction. Preserve failed checkpoints too. Do not upload source-bearing archives or raw logs to public Git; recorded hashes alone are not payload backups.
- Routine approved engineering does not require repeated owner signoff. Escalate scope changes, owner workstation actions, release authorization and significant production-risk decisions.
- Each handoff states base revision, changed files, requirement IDs, test commands/results, unresolved defects, deviations, evidence provenance and resumption instructions.
- Keep original source, proprietary packages, credentials, payment/customer data, raw logs and evidence outside this public repository. The ignore rules are a convenience, not a security boundary; review every commit.
- _development and checkpoints are excluded from the site but publicly readable in Git. Do not add confidential content or link engineering records from customer navigation.
- Public release notes, user guides, product pages and Marketplace claims remain at approved shipping behavior until Autodesk review and owner authorization.

Use professional human-readable documentation and source comments, concise and only where useful. Minimize workstation interventions; consolidate runtime checks and retain evidence. No production changes at the current gate.
