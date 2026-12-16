<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-utsushie — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-utsushie-v1`
- **Display Name**: Utsushie News-to-Video Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `utsushieNewsVideoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `utsushieNewsVideoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KawarabanArticle` (PK: `entityId`) — A bounded news article record sourced from the etzhayyim/com-etzhayyim-kawaraban wire medium, serving as the sole input artifact for utsushie rendering.
- `RenderPlan` (PK: `entityId`) — An offline render-plan artifact that specifies how a kawaraban article is to be transformed into a narrated multilingual video, including scene segmentation and audio track configu
- `SceneSegment` (PK: `entityId`) — A discrete temporal segment within a render plan, representing one visual scene with associated narration timing and transition metadata.
- `SocialPost` (PK: `entityId`) — A distribution artifact representing a rendered utsushie video ready for publication on the Aozora/AT Protocol presentation edge.
- `CharterGate` (PK: `entityId`) — A governance checkpoint artifact that validates whether a render plan or social post satisfies charter constraints before allowing execution or publication.
- `MurakumoRecord` (PK: `entityId`) — An orchestration record tracking the full lifecycle of a Murakumo run, which coordinates render plan generation, charter gate validation, and social post publication.
