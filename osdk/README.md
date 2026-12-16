<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-watatsumi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-watatsumi-v1`
- **Display Name**: Watatsumi Submersible Manufacturing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `watatsumiSubmersibleManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `watatsumiSubmersibleManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SubmersibleVessel` (PK: `entityId`) — A civilian deep-sea submersible under construction or certification, bounded by design depth and mission class constraints.
- `HullSection` (PK: `entityId`) — A modular ring-section of the submersible pressure hull, fabricated and joined per European shipyard practice.
- `PressureTestRecord` (PK: `entityId`) — A recorded hyperbaric pressure test event validating hull integrity at or above design depth.
- `SeaTrialRecord` (PK: `entityId`) — A recorded sea trial event validating propulsion, navigation, and acoustic-emission constraints in open water.
- `ClassCertificationBinder` (PK: `entityId`) — The certification binder aggregating all attestations required for class certification of a submersible vessel.
- `WeldInspectionRecord` (PK: `entityId`) — A recorded non-destructive or destructive weld inspection event on a hull section joint.
