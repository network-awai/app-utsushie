export const REPO_FULL_NAME = "network-awai/app-utsushie" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-utsushie-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.utsushienewsvideo" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppUtsushie" as const;
export const ONTOLOGY_DISPLAY_NAME = "Utsushie News-to-Video Medium" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the utsushie (写し絵) Edo-period magic-lantern moving-picture medium that transforms kawaraban news broadsheets into deterministic narrated video render plans." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/utsushie-news-video-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KawarabanArticle": "entityId",
  "RenderPlan": "entityId",
  "SceneSegment": "entityId",
  "SocialPost": "entityId",
  "CharterGate": "entityId",
  "MurakumoRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-render-plan": {
    "objectType": "RenderPlan",
    "primaryKey": "entityId"
  },
  "validate-charter-gate": {
    "objectType": "CharterGate",
    "primaryKey": "entityId"
  },
  "transition-social-post-state": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "orchestrate-murakumo-run": {
    "objectType": "MurakumoRecord",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
