import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveMigrationDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedBy: {
      displayName: 'DecidedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionDate: {
      displayName: 'DecisionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionStatus: {
      displayName: 'DecisionStatus';
      multiplicity: false;
      nullable: false;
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
    rationale: {
      displayName: 'Rationale';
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
   * Transitions a draft migration decision to approved status, authorizing the owner to apply the snapshot migration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedBy: ActionParam.PrimitiveType<'string'>;

    readonly decisionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a draft migration decision to approved status, authorizing the owner to apply the snapshot migration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveMigrationDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveMigrationDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a draft migration decision to approved status, authorizing the owner to apply the snapshot migration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decidedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionDate]
 * @param {ActionParam.PrimitiveType<"string">} decisionStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveMigrationDecision extends ActionDefinition<approveMigrationDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveMigrationDecision';
    description: 'Transitions a draft migration decision to approved status, authorizing the owner to apply the snapshot migration.';
    displayName: 'Approve Migration Decision';
    modifiedEntities: {
      MigrationDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approveMigrationDecision.ParamsDefinition;
    rid: 'ri.action.approve-migration-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-migration-decision';

    signatures: approveMigrationDecision.Signatures;
  };
  apiName: 'approveMigrationDecision';
  type: 'action';
  unsanitizedApiName: 'approve-migration-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveMigrationDecision: approveMigrationDecision = {
  apiName: 'approveMigrationDecision',
  type: 'action',
  unsanitizedApiName: 'approve-migration-decision',
  osdkMetadata: $osdkMetadata,
};
