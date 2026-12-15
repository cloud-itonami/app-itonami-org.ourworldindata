export const REPO_FULL_NAME = "cloud-itonami/app-itonami-org.ourworldindata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-org-ourworldindata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.owidenergysnapshot" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrgOurworldindata" as const;
export const ONTOLOGY_DISPLAY_NAME = "Our World In Data Energy Snapshot Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving, verifying, and tracking Our World In Data Grapher electricity production snapshots with source provenance and DataLad dataset integrity." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/owid-energy-snapshot-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnergySnapshot": "entityId",
  "SourceCatalogEntry": "entityId",
  "YataVerseReceipt": "entityId",
  "SnapshotDiff": "entityId",
  "CidManifestEntry": "entityId",
  "MigrationDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-source-catalog-entry": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  },
  "verify-source-catalog": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  },
  "record-snapshot-diff": {
    "objectType": "SnapshotDiff",
    "primaryKey": "entityId"
  },
  "approve-migration-decision": {
    "objectType": "MigrationDecision",
    "primaryKey": "entityId"
  },
  "generate-yataverse-receipt": {
    "objectType": "YataVerseReceipt",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
