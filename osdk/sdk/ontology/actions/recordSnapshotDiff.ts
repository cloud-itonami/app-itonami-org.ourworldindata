import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSnapshotDiff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diffSummary: {
      displayName: 'DiffSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    diffTimestamp: {
      displayName: 'DiffTimestamp';
      multiplicity: false;
      nullable: true;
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
    fromSnapshotId: {
      displayName: 'FromSnapshotId';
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
    rowDelta: {
      displayName: 'RowDelta';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    toSnapshotId: {
      displayName: 'ToSnapshotId';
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
   * Computes and stores the structural and data-level differences between two energy snapshots, including column order changes and row deltas.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diffSummary: ActionParam.PrimitiveType<'string'>;

    readonly diffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromSnapshotId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rowDelta?: ActionParam.PrimitiveType<'integer'> | null;

    readonly toSnapshotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes and stores the structural and data-level differences between two energy snapshots, including column order changes and row deltas.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSnapshotDiff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSnapshotDiff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes and stores the structural and data-level differences between two energy snapshots, including column order changes and row deltas.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} diffSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} [diffTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromSnapshotId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [rowDelta]
 * @param {ActionParam.PrimitiveType<"string">} toSnapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSnapshotDiff extends ActionDefinition<recordSnapshotDiff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSnapshotDiff';
    description: 'Computes and stores the structural and data-level differences between two energy snapshots, including column order changes and row deltas.';
    displayName: 'Record Snapshot Diff';
    modifiedEntities: {
      SnapshotDiff: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSnapshotDiff.ParamsDefinition;
    rid: 'ri.action.record-snapshot-diff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-snapshot-diff';

    signatures: recordSnapshotDiff.Signatures;
  };
  apiName: 'recordSnapshotDiff';
  type: 'action';
  unsanitizedApiName: 'record-snapshot-diff';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSnapshotDiff: recordSnapshotDiff = {
  apiName: 'recordSnapshotDiff',
  type: 'action',
  unsanitizedApiName: 'record-snapshot-diff',
  osdkMetadata: $osdkMetadata,
};
