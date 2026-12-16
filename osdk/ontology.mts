import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEnergySnapshot = defineObject({
  apiName: "EnergySnapshot",
  displayName: "Energy Snapshot",
  pluralDisplayName: "Energy Snapshots",
  description: "A point-in-time capture of OWID electricity production by source, stored as a DataLad dataset file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grapherSlug: str(),
    captureDate: ts(),
    csvPath: str(),
    columnCount: int(),
    isCurrentVersion: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A registered provenance record for a raw data file, including upstream URL and SHA-256 digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rawFilePath: str(),
    sourceUrl: str(),
    sha256Digest: str(),
    licenseTerms: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationDecision = defineObject({
  apiName: "MigrationDecision",
  displayName: "Migration Decision",
  pluralDisplayName: "Migration Decisions",
  description: "An owner-governed decision record for promoting or rejecting a new snapshot version.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionStatus: str(),
    decidedBy: str(),
    decisionDate: ts(),
    rationale: str(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSnapshotDiff = defineObject({
  apiName: "SnapshotDiff",
  displayName: "Snapshot Diff",
  pluralDisplayName: "Snapshot Diffs",
  description: "Measured structural and value differences between two consecutive snapshots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    oldSnapshotId: str(),
    newSnapshotId: str(),
    columnReorderDetected: bool(),
    rowsAdded: int(),
    rowsRemoved: int(),
    diffFilePath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYataVerseReceipt = defineObject({
  apiName: "YataVerseReceipt",
  displayName: "YataVerse Receipt",
  pluralDisplayName: "YataVerse Receipts",
  description: "A content-addressable receipt binding a file's CID to its storage location and integrity proof.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentId: str(),
    storagePath: str(),
    fileSizeBytes: int(),
    issuedAt: ts(),
    verificationPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCidManifestEntry = defineObject({
  apiName: "CidManifestEntry",
  displayName: "CID Manifest Entry",
  pluralDisplayName: "CID Manifest Entrys",
  description: "An entry in the global CID manifest mapping logical paths to content identifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logicalPath: str(),
    contentId: str(),
    manifestVersion: int(),
    isSuperseded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSnapshotHasSourceCatalogEntry = defineLink({
  apiName: "snapshotHasSourceCatalogEntry",
  one: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "sourceCatalogEntries",
      displayName: "sourceCatalogEntries",
      pluralDisplayName: "sourceCatalogEntries",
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

export const linkSnapshotDiffComparesSnapshots = defineLink({
  apiName: "snapshotDiffComparesSnapshots",
  one: {
    object: objSnapshotDiff,
    metadata: {
      apiName: "comparedSnapshots",
      displayName: "comparedSnapshots",
      pluralDisplayName: "comparedSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "diff",
      displayName: "diff",
      pluralDisplayName: "diff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationDecisionGovernsSnapshot = defineLink({
  apiName: "migrationDecisionGovernsSnapshot",
  one: {
    object: objMigrationDecision,
    metadata: {
      apiName: "governedSnapshots",
      displayName: "governedSnapshots",
      pluralDisplayName: "governedSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceCatalogEntryHasYataVerseReceipt = defineLink({
  apiName: "sourceCatalogEntryHasYataVerseReceipt",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "yataVerseReceipts",
      displayName: "yataVerseReceipts",
      pluralDisplayName: "yataVerseReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYataVerseReceipt,
    metadata: {
      apiName: "sourceCatalogEntry",
      displayName: "sourceCatalogEntry",
      pluralDisplayName: "sourceCatalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkYataVerseReceiptBoundToCidManifestEntry = defineLink({
  apiName: "yataVerseReceiptBoundToCidManifestEntry",
  one: {
    object: objYataVerseReceipt,
    metadata: {
      apiName: "cidManifestEntries",
      displayName: "cidManifestEntries",
      pluralDisplayName: "cidManifestEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCidManifestEntry,
    metadata: {
      apiName: "yataVerseReceipt",
      displayName: "yataVerseReceipt",
      pluralDisplayName: "yataVerseReceipt",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "owidEnergySnapshotPreservationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "owidEnergySnapshotPreservationGovernedRecords",
      displayName: "owidEnergySnapshotPreservationGovernedRecords",
      pluralDisplayName: "owidEnergySnapshotPreservationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "owidEnergySnapshotPreservationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "owidEnergySnapshotPreservationDomainItems",
      displayName: "owidEnergySnapshotPreservationDomainItems",
      pluralDisplayName: "owidEnergySnapshotPreservationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySnapshot,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSourceCatalogEntry = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "register-source-catalog-entry",
  displayName: "Register Source Catalog Entry",
  description: "Register a new raw data file in the source catalog with its upstream URL and SHA-256 digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawFilePath: reqStr(),
    sourceUrl: reqStr(),
    sha256Digest: reqStr(),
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
  description: "Recompute SHA-256 digests for all catalog entries and flag any unregistered files under raw/.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawFilePath: reqStr(),
    sourceUrl: reqStr(),
    sha256Digest: reqStr(),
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
  description: "Owner approval of a pending snapshot migration, transitioning status from draft to approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionStatus: reqStr(),
    decidedBy: reqStr(),
    decisionDate: reqTs(),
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
  description: "Record measured structural and value differences between two consecutive energy snapshots.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    oldSnapshotId: reqStr(),
    newSnapshotId: reqStr(),
    columnReorderDetected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateYataVerseReceipt = defineCreateObjectAction({
  objectType: objYataVerseReceipt,
  apiName: "generate-yata-verse-receipt",
  displayName: "Generate YataVerse Receipt",
  description: "Issue a content-addressable receipt binding a file's CID to its storage path and integrity proof.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentId: reqStr(),
    storagePath: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
