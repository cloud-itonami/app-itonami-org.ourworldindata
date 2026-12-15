import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-org.ourworldindata under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEnergySnapshot = defineObject({
  apiName: "EnergySnapshot",
  displayName: "Energy Snapshot",
  pluralDisplayName: "Energy Snapshots",
  description: "A point-in-time capture of a Grapher dataset from ourworldindata.org, representing the raw electricity production data by source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grapherSlug: str(),
    captureDate: ts(),
    columnCount: int(),
    isCurrentVersion: bool(),
    columnOrderChanged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A registered entry in the source catalog (raw/source-catalog.edn) documenting provenance, URL, and checksum for a raw data file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    sourceUrl: str(),
    sha256Hash: str(),
    licenseTerms: str(),
    registeredDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYataVerseReceipt = defineObject({
  apiName: "YataVerseReceipt",
  displayName: "YataVerse Receipt",
  pluralDisplayName: "YataVerse Receipts",
  description: "A receipt record stored under storage/yataverse-receipts/ that attests to the integrity and content-hash of a raw file at capture time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetFilePath: str(),
    contentHash: str(),
    receiptTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSnapshotDiff = defineObject({
  apiName: "SnapshotDiff",
  displayName: "Snapshot Diff",
  pluralDisplayName: "Snapshot Diffs",
  description: "A recorded diff between two snapshots, stored as DIFF.edn, capturing structural and data-level changes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromSnapshotId: str(),
    toSnapshotId: str(),
    diffSummary: str(),
    rowDelta: int(),
    diffTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCidManifestEntry = defineObject({
  apiName: "CidManifestEntry",
  displayName: "CID Manifest Entry",
  pluralDisplayName: "CID Manifest Entrys",
  description: "An entry in the storage/cid-manifest.edn file mapping file paths to their content identifiers for DataLad integrity tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    contentId: str(),
    fileSizeBytes: int(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationDecision = defineObject({
  apiName: "MigrationDecision",
  displayName: "Migration Decision",
  pluralDisplayName: "Migration Decisions",
  description: "An owner-level decision record governing whether a snapshot migration (e.g. from initial to 2026-11-21 capture) should be applied.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionStatus: str(),
    decidedBy: str(),
    rationale: str(),
    decisionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSnapshotHasSourceEntry = defineLink({
  apiName: "snapshotHasSourceEntry",
  one: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "sourceEntries",
      displayName: "sourceEntries",
      pluralDisplayName: "sourceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotHasDiff = defineLink({
  apiName: "snapshotHasDiff",
  one: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "diffs",
      displayName: "diffs",
      pluralDisplayName: "diffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSnapshotDiff,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceEntryHasReceipt = defineLink({
  apiName: "sourceEntryHasReceipt",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "receipts",
      displayName: "receipts",
      pluralDisplayName: "receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYataVerseReceipt,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceEntryHasManifestEntry = defineLink({
  apiName: "sourceEntryHasManifestEntry",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "manifestEntries",
      displayName: "manifestEntries",
      pluralDisplayName: "manifestEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCidManifestEntry,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotHasMigrationDecision = defineLink({
  apiName: "snapshotHasMigrationDecision",
  one: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "migrationDecisions",
      displayName: "migrationDecisions",
      pluralDisplayName: "migrationDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationDecision,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSourceCatalogEntry = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "register-source-catalog-entry",
  displayName: "Register Source Catalog Entry",
  description: "Adds a new file path, source URL, and SHA-256 checksum to the source catalog, ensuring provenance is tracked for every raw data file.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    sourceUrl: reqStr(),
    sha256Hash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceCatalog = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "verify-source-catalog",
  displayName: "Verify Source Catalog",
  description: "Recomputes SHA-256 hashes for all registered entries and flags any unregistered files under raw/ as verification failures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    sourceUrl: reqStr(),
    sha256Hash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSnapshotDiff = defineCreateObjectAction({
  objectType: objSnapshotDiff,
  apiName: "record-snapshot-diff",
  displayName: "Record Snapshot Diff",
  description: "Computes and stores the structural and data-level differences between two energy snapshots, including column order changes and row deltas.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fromSnapshotId: reqStr(),
    toSnapshotId: reqStr(),
    diffSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMigrationDecision = defineCreateObjectAction({
  objectType: objMigrationDecision,
  apiName: "approve-migration-decision",
  displayName: "Approve Migration Decision",
  description: "Transitions a draft migration decision to approved status, authorizing the owner to apply the snapshot migration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionStatus: reqStr(),
    decidedBy: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateYataverseReceipt = defineCreateObjectAction({
  objectType: objYataVerseReceipt,
  apiName: "generate-yataverse-receipt",
  displayName: "Generate YataVerse Receipt",
  description: "Creates a new receipt record under storage/yataverse-receipts/ attesting to the content hash of a raw file at the time of capture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetFilePath: reqStr(),
    contentHash: reqStr(),
    receiptTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
