# Engineering change control

Revision 0.3 | 2027-01-01

Start each assignment with BASELINE.md, current Git revision, relevant decision and requirement IDs, approved source baseline and task evidence. Do not substitute old handoffs or silently expand scope.

- Owner approval required to alter locked decisions, remove existing functionality, widen scope, authorize release or resume frozen Stream Deck work.
- Record proposed architecture changes, rationale, alternatives, affected requirement IDs, compatibility and testing before implementation.
- Record Autodesk limitations as observed evidence with environment and scope; do not equate API failures with licensing restrictions without evidence.
- Keep one current record set: DECISION_REGISTER (scope), MASTER_SPECIFICATION (requirements/priorities), TECHNICAL_CONTRACTS (invariants), ACCEPTANCE_MATRIX (tests), DEVELOPMENT_STATUS (next work), TOOL_REFERENCES (source lookup), COMPETITIVE_ASSESSMENT (comparisons), checkpoints (immutable evidence). Use Git history for revisions and preserve controlled source-bearing recovery archives. Do not duplicate status in another handoff. On changed docs use the installed repo-doc-reconciliation audit; verify links, duplicate groups, diff and semantic authority. Use Engineering Route, operation-qualified local tools and compact per-task receipts, Python-first deterministic verification; investigate failures, do not re reason passing tests. Relevant Fusion, Blender, Stream Deck specialist skills; select only when applicable.
- At every meaningful engineering checkpoint append a milestone record to [checkpoints](../checkpoints/README.md), including parent Git revision, artifact SHA-256, inventory, tests, limitations and reconstruction. Preserve failed checkpoints too. Do not upload source-bearing archives or raw logs to public Git; recorded hashes alone are not payload backups.
- Routine approved engineering does not require repeated owner signoff. Escalate scope changes, owner workstation actions, release authorization and significant production-risk decisions.
- Each handoff states base revision, changed files, requirement IDs, test commands/results, unresolved defects, deviations, evidence provenance and resumption instructions.
- Keep original source, proprietary packages, credentials, payment/customer data, raw logs and evidence outside this public repository. The ignore rules are a convenience, not a security boundary; review every commit.
- _development and checkpoints are excluded from the site but publicly readable in Git. Do not add confidential content or link engineering records from customer navigation.
- Public release notes, user guides, product pages and Marketplace claims remain at approved shipping behavior. Website brand updates are separate; do not publish new feature or marketing claims before owner review, qualification and applicable Autodesk approval.

Use professional human-readable documentation and source comments, concise and only where useful. Minimize workstation interventions; consolidate runtime checks and retain evidence. No production changes at the current gate. Code and protected implementation archives belong only in controlled private storage or an explicitly authorized private source repository; never put them in this public repo.
