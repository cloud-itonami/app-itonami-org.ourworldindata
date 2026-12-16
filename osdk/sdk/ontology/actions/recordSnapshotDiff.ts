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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    columnReorderDetected: {
      displayName: 'ColumnReorderDetected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diffFilePath: {
      displayName: 'DiffFilePath';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    newSnapshotId: {
      displayName: 'NewSnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    oldSnapshotId: {
      displayName: 'OldSnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rowsAdded: {
      displayName: 'RowsAdded';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    rowsRemoved: {
      displayName: 'RowsRemoved';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Record measured structural and value differences between two consecutive energy snapshots.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly columnReorderDetected: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diffFilePath?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly newSnapshotId: ActionParam.PrimitiveType<'string'>;

    readonly oldSnapshotId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rowsAdded?: ActionParam.PrimitiveType<'integer'> | null;

    readonly rowsRemoved?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record measured structural and value differences between two consecutive energy snapshots.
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
 * Record measured structural and value differences between two consecutive energy snapshots.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} columnReorderDetected
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [diffFilePath]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} newSnapshotId
 * @param {ActionParam.PrimitiveType<"string">} oldSnapshotId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [rowsAdded]
 * @param {ActionParam.PrimitiveType<"integer">} [rowsRemoved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSnapshotDiff extends ActionDefinition<recordSnapshotDiff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSnapshotDiff';
    description: 'Record measured structural and value differences between two consecutive energy snapshots.';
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
