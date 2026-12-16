import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKawarabanArticle = defineObject({
  apiName: "KawarabanArticle",
  displayName: "Kawaraban Article",
  pluralDisplayName: "Kawaraban Articles",
  description: "A bounded news article record sourced from the etzhayyim/com-etzhayyim-kawaraban wire medium, serving as the sole input artifact for utsushie rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headline: str(),
    bodyText: str(),
    publicationDate: ts(),
    sourceWireId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPlan = defineObject({
  apiName: "RenderPlan",
  displayName: "Render Plan",
  pluralDisplayName: "Render Plans",
  description: "An offline render-plan artifact that specifies how a kawaraban article is to be transformed into a narrated multilingual video, including scene segmentation and audio track configu",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceArticleId: str(),
    totalDurationSeconds: dbl(),
    narrationLanguage: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneSegment = defineObject({
  apiName: "SceneSegment",
  displayName: "Scene Segment",
  pluralDisplayName: "Scene Segments",
  description: "A discrete temporal segment within a render plan, representing one visual scene with associated narration timing and transition metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceIndex: int(),
    durationSeconds: dbl(),
    narrationScript: str(),
    visualPrompt: str(),
    transitionType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A distribution artifact representing a rendered utsushie video ready for publication on the Aozora/AT Protocol presentation edge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renderPlanId: str(),
    postState: str(),
    atProtocolUri: str(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance checkpoint artifact that validates whether a render plan or social post satisfies charter constraints before allowing execution or publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateType: str(),
    passed: bool(),
    evaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoRecord = defineObject({
  apiName: "MurakumoRecord",
  displayName: "Murakumo Record",
  pluralDisplayName: "Murakumo Records",
  description: "An orchestration record tracking the full lifecycle of a Murakumo run, which coordinates render plan generation, charter gate validation, and social post publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRenderPlanForArticle = defineLink({
  apiName: "renderPlanForArticle",
  one: {
    object: objRenderPlan,
    metadata: {
      apiName: "renderPlans",
      displayName: "renderPlans",
      pluralDisplayName: "renderPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKawarabanArticle,
    metadata: {
      apiName: "sourceArticle",
      displayName: "sourceArticle",
      pluralDisplayName: "sourceArticle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneSegmentOfPlan = defineLink({
  apiName: "sceneSegmentOfPlan",
  one: {
    object: objSceneSegment,
    metadata: {
      apiName: "sceneSegments",
      displayName: "sceneSegments",
      pluralDisplayName: "sceneSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostFromPlan = defineLink({
  apiName: "socialPostFromPlan",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "sourcePlan",
      displayName: "sourcePlan",
      pluralDisplayName: "sourcePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterGateForArtifact = defineLink({
  apiName: "charterGateForArtifact",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "charterGates",
      displayName: "charterGates",
      pluralDisplayName: "charterGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "gatedArtifact",
      displayName: "gatedArtifact",
      pluralDisplayName: "gatedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoOrchestrates = defineLink({
  apiName: "murakumoOrchestrates",
  one: {
    object: objMurakumoRecord,
    metadata: {
      apiName: "orchestratedPlans",
      displayName: "orchestratedPlans",
      pluralDisplayName: "orchestratedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "orchestratingRun",
      displayName: "orchestratingRun",
      pluralDisplayName: "orchestratingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "utsushieNewsVideoToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "utsushieNewsVideoGovernedRecords",
      displayName: "utsushieNewsVideoGovernedRecords",
      pluralDisplayName: "utsushieNewsVideoGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKawarabanArticle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "utsushieNewsVideoToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "utsushieNewsVideoDomainItems",
      displayName: "utsushieNewsVideoDomainItems",
      pluralDisplayName: "utsushieNewsVideoDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKawarabanArticle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGenerateRenderPlan = defineCreateObjectAction({
  objectType: objRenderPlan,
  apiName: "generate-render-plan",
  displayName: "Generate Render Plan",
  description: "Creates a new RenderPlan from a KawarabanArticle, computing scene segments, narration language, and total duration based on article length and content analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceArticleId: reqStr(),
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
  description: "Evaluates a RenderPlan or SocialPost against charter constraints, producing a CharterGate record with pass/fail determination and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateType: reqStr(),
    passed: reqBool(),
    evaluatedAt: reqTs(),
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
  description: "Transitions a SocialPost from queued state to published, assigning an AT Protocol URI and recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renderPlanId: reqStr(),
    postState: reqStr(),
    atProtocolUri: reqStr(),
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
  description: "Advances a SocialPost through its state machine (draft → queued → published → archived) with state transition validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renderPlanId: reqStr(),
    postState: reqStr(),
    atProtocolUri: reqStr(),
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
  description: "Initiates or resumes a Murakumo orchestration run that coordinates render plan generation, charter gate validation, and social post publication in sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
