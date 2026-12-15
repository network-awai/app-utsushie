import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KawarabanArticle } from './KawarabanArticle.js';
import type { SceneSegment } from './SceneSegment.js';
import type { SocialPost } from './SocialPost.js';
import type { CharterGate } from './CharterGate.js';
import type { MurakumoRecord } from './MurakumoRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RenderPlan {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeterministic'
    | 'narrationLanguage'
    | 'sceneCount'
    | 'totalDurationSeconds'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gatingCharterGate: $SingleLinkAccessor<CharterGate>;
    readonly orchestratingMurakumoRecord: $SingleLinkAccessor<MurakumoRecord>;
    readonly sceneSegments: SceneSegment.ObjectSet;
    readonly socialPosts: SocialPost.ObjectSet;
    readonly sourceArticle: $SingleLinkAccessor<KawarabanArticle>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDeterministic'
     */
    readonly isDeterministic: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NarrationLanguage'
     */
    readonly narrationLanguage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SceneCount'
     */
    readonly sceneCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalDurationSeconds'
     */
    readonly totalDurationSeconds: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RenderPlan, RenderPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderPlan.Props = keyof RenderPlan.Props,
  > = $Osdk.Instance<RenderPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderPlan.Props = keyof RenderPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RenderPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RenderPlan';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RenderPlan.ObjectSet;
    props: RenderPlan.Props;
    linksType: RenderPlan.Links;
    strictProps: RenderPlan.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RenderPlan';
    description: 'A deterministic plan containing scenes and narration sequences produced by the render_plan method, ready for video assembly without model invocation at R0.';
    displayName: 'Render Plan';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      gatingCharterGate: $ObjectMetadata.Link<CharterGate, false>;
      orchestratingMurakumoRecord: $ObjectMetadata.Link<MurakumoRecord, false>;
      sceneSegments: $ObjectMetadata.Link<SceneSegment, true>;
      socialPosts: $ObjectMetadata.Link<SocialPost, true>;
      sourceArticle: $ObjectMetadata.Link<KawarabanArticle, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDeterministic'
       */
      isDeterministic: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NarrationLanguage'
       */
      narrationLanguage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneCount'
       */
      sceneCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalDurationSeconds'
       */
      totalDurationSeconds: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RenderPlan';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RenderPlan = {
  type: 'object',
  apiName: 'RenderPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RenderPlan',
  },
} satisfies RenderPlan & { internalDoNotUseMetadata: { rid: string } } as RenderPlan;
