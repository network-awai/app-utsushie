import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace orchestrateMurakumoRun {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    orchestrationState: {
      displayName: 'OrchestrationState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runCount: {
      displayName: 'RunCount';
      multiplicity: false;
      nullable: false;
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
   * Triggers a new pipeline run in the murakumo orchestration layer, coordinating render plan generation and social post distribution.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly orchestrationState: ActionParam.PrimitiveType<'string'>;

    readonly runCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a new pipeline run in the murakumo orchestration layer, coordinating render plan generation and social post distribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: orchestrateMurakumoRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<orchestrateMurakumoRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a new pipeline run in the murakumo orchestration layer, coordinating render plan generation and social post distribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRunAt
 * @param {ActionParam.PrimitiveType<"string">} orchestrationState
 * @param {ActionParam.PrimitiveType<"integer">} runCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface orchestrateMurakumoRun extends ActionDefinition<orchestrateMurakumoRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'orchestrateMurakumoRun';
    description: 'Triggers a new pipeline run in the murakumo orchestration layer, coordinating render plan generation and social post distribution.';
    displayName: 'Orchestrate Murakumo Run';
    modifiedEntities: {
      MurakumoRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: orchestrateMurakumoRun.ParamsDefinition;
    rid: 'ri.action.orchestrate-murakumo-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'orchestrate-murakumo-run';

    signatures: orchestrateMurakumoRun.Signatures;
  };
  apiName: 'orchestrateMurakumoRun';
  type: 'action';
  unsanitizedApiName: 'orchestrate-murakumo-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const orchestrateMurakumoRun: orchestrateMurakumoRun = {
  apiName: 'orchestrateMurakumoRun',
  type: 'action',
  unsanitizedApiName: 'orchestrate-murakumo-run',
  osdkMetadata: $osdkMetadata,
};
