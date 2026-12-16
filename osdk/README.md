<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-org.ourworldindata — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-org-ourworldindata-v1`
- **Display Name**: OWID Energy Snapshot Preservation
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `owidEnergySnapshotPreservationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `owidEnergySnapshotPreservationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EnergySnapshot` (PK: `entityId`) — A point-in-time capture of OWID electricity production by source, stored as a DataLad dataset file.
- `SourceCatalogEntry` (PK: `entityId`) — A registered provenance record for a raw data file, including upstream URL and SHA-256 digest.
- `MigrationDecision` (PK: `entityId`) — An owner-governed decision record for promoting or rejecting a new snapshot version.
- `SnapshotDiff` (PK: `entityId`) — Measured structural and value differences between two consecutive snapshots.
- `YataVerseReceipt` (PK: `entityId`) — A content-addressable receipt binding a file's CID to its storage location and integrity proof.
- `CidManifestEntry` (PK: `entityId`) — An entry in the global CID manifest mapping logical paths to content identifiers.
