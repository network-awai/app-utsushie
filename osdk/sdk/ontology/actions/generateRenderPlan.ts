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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    narrationLanguage: {
      displayName: 'NarrationLanguage';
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
    sourceArticleId: {
      displayName: 'SourceArticleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a new RenderPlan from a KawarabanArticle, computing scene segments, narration language, and total duration based on article length and content analysis.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly narrationLanguage: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceArticleId: ActionParam.PrimitiveType<'string'>;

    readonly totalDurationSeconds: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new RenderPlan from a KawarabanArticle, computing scene segments, narration language, and total duration based on article length and content analysis.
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
 * Creates a new RenderPlan from a KawarabanArticle, computing scene segments, narration language, and total duration based on article length and content analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} narrationLanguage
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceArticleId
 * @param {ActionParam.PrimitiveType<"double">} totalDurationSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateRenderPlan extends ActionDefinition<generateRenderPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateRenderPlan';
    description: 'Creates a new RenderPlan from a KawarabanArticle, computing scene segments, narration language, and total duration based on article length and content analysis.';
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
