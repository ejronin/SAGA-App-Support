# Host compatibility matrix

Revision 0.1 | 2026-12-05 | Engineering targets and evidence, not a public compatibility guarantee

One SAGA entitlement and installer. Personal Use is the core baseline. Additional Autodesk capabilities are optional enhancements only when supported and individually verified. Do not assume a non-Personal Use result means a commercial or unrestricted license.

| Environment | Core policy | Qualification |
|---|---|---|
| Personal Use | Full independently supported SAGA core | Bounded Gate 1 probes demonstrated; product qualification open |
| Commercial | Same core + verified optional host enhancements | Runtime open |
| Commercial trial | Same core + actually available host capabilities | Runtime open |
| Education/startup/other | Same core; detect individual capabilities | Runtime open |
| Unknown/detection failure | Retain independent core; verify optional commands | Open |
| Read-only/restricted document | Preserve data, explain blocked operations | Open |
| Offline | Local supported operations subject to legitimate host/SAGA access | Open |
| Subscription transitions | Preserve committed content, captures, BOM, scenes and publications; offer permitted fallback | Open |

Target capability groups A01–A12 are not all qualified. Personal Use demonstrations: occurrence inventory, counts, temporary graphics, camera/capture, projection, mesh extraction, animation frames, section curves and fixture restoration. Persistent document references, integrated exports, native paid services and complex models remain open.

UI and external controls must distinguish Autodesk restrictions from SAGA entitlement, document conditions, unsupported host versions and ordinary errors. Do not advertise a restricted feature as available, force an Autodesk upgrade or circumvent a licensing restriction. Personal Use eligibility remains governed by Autodesk. No production preview API dependency.
