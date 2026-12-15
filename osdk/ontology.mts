import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-utsushie under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKawarabanArticle = defineObject({
  apiName: "KawarabanArticle",
  displayName: "Kawaraban Article",
  pluralDisplayName: "Kawaraban Articles",
  description: "A bounded news record from the kawaraban (瓦版) printed broadsheet source medium, serving as the input artifact for utsushie video projection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headline: str(),
    bodyText: str(),
    publishedAt: ts(),
    editionNumber: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPlan = defineObject({
  apiName: "RenderPlan",
  displayName: "Render Plan",
  pluralDisplayName: "Render Plans",
  description: "A deterministic plan containing scenes and narration sequences produced by the render_plan method, ready for video assembly without model invocation at R0.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneCount: int(),
    totalDurationSeconds: dbl(),
    narrationLanguage: str(),
    isDeterministic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneSegment = defineObject({
  apiName: "SceneSegment",
  displayName: "Scene Segment",
  pluralDisplayName: "Scene Segments",
  description: "An individual scene within a render plan, mapping a portion of the kawaraban article to a visual and audio segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceIndex: int(),
    durationSeconds: dbl(),
    visualPrompt: str(),
    narrationText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social media post managed through the state machine, representing the AT Protocol presentation edge for utsushie video distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postText: str(),
    state: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance gate that validates render plans and social posts against repository charter contracts before allowing progression.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    isPassed: bool(),
    evaluatedAt: ts(),
    failureCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoRecord = defineObject({
  apiName: "MurakumoRecord",
  displayName: "Murakumo Record",
  pluralDisplayName: "Murakumo Records",
  description: "A record in the murakumo (雲) orchestration layer that coordinates render plan generation and social post lifecycle across the utsushie pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orchestrationState: str(),
    lastRunAt: ts(),
    runCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkKawarabanArticleToRenderPlan = defineLink({
  apiName: "kawarabanArticleToRenderPlan",
  one: {
    object: objKawarabanArticle,
    metadata: {
      apiName: "renderPlans",
      displayName: "renderPlans",
      pluralDisplayName: "renderPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "sourceArticle",
      displayName: "sourceArticle",
      pluralDisplayName: "sourceArticle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRenderPlanToSceneSegment = defineLink({
  apiName: "renderPlanToSceneSegment",
  one: {
    object: objRenderPlan,
    metadata: {
      apiName: "sceneSegments",
      displayName: "sceneSegments",
      pluralDisplayName: "sceneSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneSegment,
    metadata: {
      apiName: "parentRenderPlan",
      displayName: "parentRenderPlan",
      pluralDisplayName: "parentRenderPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRenderPlanToSocialPost = defineLink({
  apiName: "renderPlanToSocialPost",
  one: {
    object: objRenderPlan,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "sourceRenderPlan",
      displayName: "sourceRenderPlan",
      pluralDisplayName: "sourceRenderPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterGateToRenderPlan = defineLink({
  apiName: "charterGateToRenderPlan",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "gatedRenderPlans",
      displayName: "gatedRenderPlans",
      pluralDisplayName: "gatedRenderPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "gatingCharterGate",
      displayName: "gatingCharterGate",
      pluralDisplayName: "gatingCharterGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoRecordToRenderPlan = defineLink({
  apiName: "murakumoRecordToRenderPlan",
  one: {
    object: objMurakumoRecord,
    metadata: {
      apiName: "orchestratedRenderPlans",
      displayName: "orchestratedRenderPlans",
      pluralDisplayName: "orchestratedRenderPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "orchestratingMurakumoRecord",
      displayName: "orchestratingMurakumoRecord",
      pluralDisplayName: "orchestratingMurakumoRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateRenderPlan = defineCreateObjectAction({
  objectType: objRenderPlan,
  apiName: "generate-render-plan",
  displayName: "Generate Render Plan",
  description: "Produces a deterministic render plan from a kawaraban article by invoking the render_plan method, generating scenes and narration without model calls at R0.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneCount: reqInt(),
    totalDurationSeconds: reqDbl(),
    narrationLanguage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateCharterGate = defineCreateObjectAction({
  objectType: objCharterGate,
  apiName: "validate-charter-gate",
  displayName: "Validate Charter Gate",
  description: "Evaluates a charter gate against a render plan or social post to determine whether the artifact passes governance constraints before progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    isPassed: reqBool(),
    evaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionSocialPostState = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "transition-social-post-state",
  displayName: "Transition Social Post State",
  description: "Advances a social post through its state machine lifecycle, moving from draft to review to published or rejected states.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postText: reqStr(),
    state: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOrchestrateMurakumoRun = defineCreateObjectAction({
  objectType: objMurakumoRecord,
  apiName: "orchestrate-murakumo-run",
  displayName: "Orchestrate Murakumo Run",
  description: "Triggers a new pipeline run in the murakumo orchestration layer, coordinating render plan generation and social post distribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orchestrationState: reqStr(),
    lastRunAt: reqTs(),
    runCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publishes a validated social post to the AT Protocol presentation edge, making the utsushie video content available on the network.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postText: reqStr(),
    state: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
