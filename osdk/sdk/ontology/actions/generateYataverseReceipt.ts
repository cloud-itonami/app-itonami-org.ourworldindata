import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateYataverseReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentHash: {
      displayName: 'ContentHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    receiptTimestamp: {
      displayName: 'ReceiptTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetFilePath: {
      displayName: 'TargetFilePath';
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
   * Creates a new receipt record under storage/yataverse-receipts/ attesting to the content hash of a raw file at the time of capture.
   */
  export interface Params {
    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly receiptTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetFilePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new receipt record under storage/yataverse-receipts/ attesting to the content hash of a raw file at the time of capture.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateYataverseReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateYataverseReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new receipt record under storage/yataverse-receipts/ attesting to the content hash of a raw file at the time of capture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} receiptTimestamp
 * @param {ActionParam.PrimitiveType<"string">} targetFilePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateYataverseReceipt extends ActionDefinition<generateYataverseReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateYataverseReceipt';
    description: 'Creates a new receipt record under storage/yataverse-receipts/ attesting to the content hash of a raw file at the time of capture.';
    displayName: 'Generate YataVerse Receipt';
    modifiedEntities: {
      YataVerseReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: generateYataverseReceipt.ParamsDefinition;
    rid: 'ri.action.generate-yataverse-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-yataverse-receipt';

    signatures: generateYataverseReceipt.Signatures;
  };
  apiName: 'generateYataverseReceipt';
  type: 'action';
  unsanitizedApiName: 'generate-yataverse-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateYataverseReceipt: generateYataverseReceipt = {
  apiName: 'generateYataverseReceipt',
  type: 'action',
  unsanitizedApiName: 'generate-yataverse-receipt',
  osdkMetadata: $osdkMetadata,
};
