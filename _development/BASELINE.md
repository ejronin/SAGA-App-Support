# SAGA for Fusion — modernization engineering baseline

Record: SAGA-FUS-MOD-001 | Revision 0.28 | 2027-01-01

**Engineering working record; not customer documentation.** This directory is excluded from GitHub Pages, but is publicly readable in Git. The owner approved this arrangement. Keep confidential material and source archives in controlled storage outside this repository.

## Authority
Fusion first, with 1.5 as the modernization target; recover and qualify G4D9R2F before new features. Blender remains planned subsequent work, Stream Deck frozen under D09. Modernize rather than rewrite. Owner-approved decisions take precedence over engineering proposals. No production changes or Marketplace submission are authorized by this record alone.

Statuses: **LOCKED** = owner-approved direction; **DEMONSTRATED** = bounded test evidence; **PROPOSED** = engineering recommendation, not a shipping commitment; **OPEN** = unresolved or unqualified. A feasibility pass is not production qualification.

## Source baseline
- Installed SAGA Fusion 1.0.1 is authoritative. Autodesk 1.0.2 is the distribution designation for the same core, owner-confirmed; MSI equivalence has not been independently compared.
- Original Fusion source embedded in the frozen Stream Deck handoff was verified identical to the installed archive (123 files). Preserve originals and derive a working tree.
- Intake reported 49 Python files passing static syntax parsing. Original complete development tests were not in the installed bundle; frozen handoff tests independently reproduced (139/139); two shipping-source smoke assertions passed. See REGRESSION_BASELINE.md.
- Blender was reference-only at intake (reference package designated GPL-3.0-or-later). Recover any actual prior development separately; no code incorporation or proprietary distribution license assumptions.
- Source and evidence identifiers (SHA-256 from intake; originals remain outside Git):
  - Fusion installed archive: 6f4747bdcf56064ffee638088b591455b890b1fc511594abb06f0ee680293d91
  - Stream Deck frozen handoff: bd833974ac9e5cec8ec4f3c0b14c61caa6e219b98cc5b902e0abf3c1169b4230
  - Gate 1 initial evidence: 9848860664b7e851d4174e423588493fdba8d6a6d733cbd36dedcb37e82e6f42
  - Gate 1 corrected evidence: 3dc2be092f6d24bc513df0452f807777909451cf33647d4ffefab4e60ed653ec
  - Gate 1 consolidated evidence: d607d834bcd40a88b5592f80963f3545471a6063567c51bfa316facc08a53cde

## Reading order
1. [Decision register](DECISION_REGISTER.md) — binding scope and controls.
2. [Requirements](REQUIREMENTS.md) — proposed feature groups and traceability.
3. [Architecture](ARCHITECTURE.md) — existing foundations, proposed service boundaries.
4. [Qualification](QUALIFICATION.md) and [compatibility matrix](COMPATIBILITY_MATRIX.md) — evidence and limitations.
5. [Development status](DEVELOPMENT_STATUS.md) — gates, blockers and next actions.
6. [Change control](CHANGE_CONTROL.md) — engineering handoff and release rules.
7. [Competitive assessment](COMPETITIVE_ASSESSMENT.md) and [regression baseline](REGRESSION_BASELINE.md) — Gate 2 source benchmark plan and independent tests.
8. [Master specification](MASTER_SPECIFICATION.md), [technical contracts](TECHNICAL_CONTRACTS.md), and [acceptance matrix](ACCEPTANCE_MATRIX.md) — Gate 3 development direction approved; dependent design and runtime qualification remain open.

The earlier standalone baseline and Gate 1–2 engineering record remain preserved outside this repository. This public-Git working set captures their substantive direction without raw evidence, source, credentials or workstation identifiers.

9. [Gate 4A foundation](GATE4A_FOUNDATION.md) — owner approval, isolated implementation, verification, defects and reproducible checkpoint provenance.

10. [Tool and coding references](TOOL_REFERENCES.md) - operation-specific source documentation and candidate tools; verify against current installed versions.

11. [Checkpoint register](../checkpoints/README.md) — owner-directed milestone provenance and recovery instructions, excluded from GitHub Pages. Latest [G4D9R2F checkpoint](../checkpoints/2026-12-10_G4D9R2F.md).
