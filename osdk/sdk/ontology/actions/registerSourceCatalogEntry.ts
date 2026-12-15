import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSourceCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filePath: {
      displayName: 'FilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseTerms: {
      displayName: 'LicenseTerms';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredDate: {
      displayName: 'RegisteredDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sha256Hash: {
      displayName: 'Sha256Hash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a new file path, source URL, and SHA-256 checksum to the source catalog, ensuring provenance is tracked for every raw data file.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseTerms?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sha256Hash: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new file path, source URL, and SHA-256 checksum to the source catalog, ensuring provenance is tracked for every raw data file.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSourceCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSourceCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new file path, source URL, and SHA-256 checksum to the source catalog, ensuring provenance is tracked for every raw data file.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [licenseTerms]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredDate]
 * @param {ActionParam.PrimitiveType<"string">} sha256Hash
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSourceCatalogEntry extends ActionDefinition<registerSourceCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSourceCatalogEntry';
    description: 'Adds a new file path, source URL, and SHA-256 checksum to the source catalog, ensuring provenance is tracked for every raw data file.';
    displayName: 'Register Source Catalog Entry';
    modifiedEntities: {
      SourceCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSourceCatalogEntry.ParamsDefinition;
    rid: 'ri.action.register-source-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-source-catalog-entry';

    signatures: registerSourceCatalogEntry.Signatures;
  };
  apiName: 'registerSourceCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'register-source-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSourceCatalogEntry: registerSourceCatalogEntry = {
  apiName: 'registerSourceCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'register-source-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
