import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateRenderPlan {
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
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    narrationLanguage: {
      displayName: 'NarrationLanguage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneCount: {
      displayName: 'SceneCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalDurationSeconds: {
      displayName: 'TotalDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Produces a deterministic render plan from a kawaraban article by invoking the render_plan method, generating scenes and narration without model calls at R0.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly narrationLanguage: ActionParam.PrimitiveType<'string'>;

    readonly sceneCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalDurationSeconds: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a deterministic render plan from a kawaraban article by invoking the render_plan method, generating scenes and narration without model calls at R0.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateRenderPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateRenderPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a deterministic render plan from a kawaraban article by invoking the render_plan method, generating scenes and narration without model calls at R0.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeterministic]
 * @param {ActionParam.PrimitiveType<"string">} narrationLanguage
 * @param {ActionParam.PrimitiveType<"integer">} sceneCount
 * @param {ActionParam.PrimitiveType<"double">} totalDurationSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateRenderPlan extends ActionDefinition<generateRenderPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateRenderPlan';
    description: 'Produces a deterministic render plan from a kawaraban article by invoking the render_plan method, generating scenes and narration without model calls at R0.';
    displayName: 'Generate Render Plan';
    modifiedEntities: {
      RenderPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: generateRenderPlan.ParamsDefinition;
    rid: 'ri.action.generate-render-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-render-plan';

    signatures: generateRenderPlan.Signatures;
  };
  apiName: 'generateRenderPlan';
  type: 'action';
  unsanitizedApiName: 'generate-render-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateRenderPlan: generateRenderPlan = {
  apiName: 'generateRenderPlan',
  type: 'action',
  unsanitizedApiName: 'generate-render-plan',
  osdkMetadata: $osdkMetadata,
};
