export const REPO_FULL_NAME = "cloud-itonami/app-itonami-org.ourworldindata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-org-ourworldindata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.owidenergysnapshotpreservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrgOurworldindata" as const;
export const ONTOLOGY_DISPLAY_NAME = "OWID Energy Snapshot Preservation" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving Our World in Data electricity-generation snapshots, their source provenance, migration decisions, and content-addressable integrity receipts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "owidEnergySnapshotPreservationToRepositoryAnchor",
    "fromObject": "EnergySnapshot",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "owidEnergySnapshotPreservationToCanonicalParent",
    "fromObject": "EnergySnapshot",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/owid-energy-snapshot-preservation-osdk/1" as const;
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
  "MigrationDecision": "entityId",
  "SnapshotDiff": "entityId",
  "YataVerseReceipt": "entityId",
  "CidManifestEntry": "entityId"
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
  "approve-migration-decision": {
    "objectType": "MigrationDecision",
    "primaryKey": "entityId"
  },
  "record-snapshot-diff": {
    "objectType": "SnapshotDiff",
    "primaryKey": "entityId"
  },
  "generate-yata-verse-receipt": {
    "objectType": "YataVerseReceipt",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
