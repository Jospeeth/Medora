# Development workflow

## Research before implementation

1. Inspect implementation quality, requirements, manifests and scripts. Identify reusable internal components, contracts, assets and dependencies.
2. In order, evaluate maintained open-source libraries, scientific databases, openly licensed educational resources, and existing anatomical models or illustrations. Adapt and optimize suitable resources before creating a custom solution.
3. Inspect authoritative sources, official APIs or downloads, availability, version and exact rights. Record blockers, compare alternatives and recommend the leanest compatible option. Check maintenance, iOS/Expo compatibility, performance and licensing. Avoid duplicate dependencies.
4. Present reuse versus new work, integration risks and the recommended approach. Implement within approved scope. Test functionality, performance, accessibility and scientific consistency. Update relevant records.

State exactly what was inspected. If access fails, record the limitation and leave evidence fields unknown. Never infer availability, licensing or permission from a candidate URL.

## Iteration and handoff

Start with a targeted audit of the affected feature, contracts, tests and records. A comprehensive audit is warranted only when explicitly requested or required by a major architectural change. Carry forward unchanged findings. Avoid regenerating existing assets or educational content where reuse meets the task.

Within the approved scope, assess gaps against the [product vision](../PRODUCT_VISION.md), prioritize by learner value, complexity, dependencies and risk, then implement and validate the highest-priority actionable work. Review architecture, performance, accessibility, usability and scientific consistency. Fix in-scope findings and record the next opportunity. Periodically assess curriculum coverage, learner expectations, interactive teaching opportunities, retention, automation, technical debt, medical review and commercial readiness. Stop at the scope boundary, a critical blocker or the allocated budget.

| Record | Authority |
|---|---|
| [Roadmap](../ROADMAP.md) / [next task](../NEXT_TASK.md) | Approved sequencing / immediate handoff and acceptance criteria |
| [Feature matrix](../FEATURE_MATRIX.md) / [backlog](../BACKLOG.md) | Implemented, partial and planned capability / candidates awaiting selection |
| [Development log](../DEVELOPMENT_LOG.md) / [known issues](../KNOWN_ISSUES.md) | Delivery history / unresolved limitations |
| [Testing](../TESTING.md) | QA procedures and observed results |

Update only affected records. A feature is complete when its acceptance criteria pass. Record checks in the PR. Keep commits small, independently reviewable and imperative.

## First integration review

1. Inventory current functionality and reusable contracts, assets and scripts. Compare code with the feature matrix and validation records. Separate present files from validated behavior.
2. Research the [candidate catalog](MEDICAL_SOURCES.md). Verify official API and dataset endpoints, exact asset-level rights, versions and review needs. Identify features that can reuse assets and tooling.
3. Present a prioritized matrix before bulk imports or major architecture changes. Each row should capture feature, candidate, evidence links, access method, version, rights, reuse path, integration risks, review owner or gap, priority, and effort with and without reuse. State assumptions and estimate time saved as the difference of those ranges.
4. Propose phases, starting with an inventory and rights review, then one approved vertical pilot through ingestion, medical review and release checks, then expansion based on measured results. Update the existing roadmap after decisions.

## Two-agent coordination

- Before editing, use one coordinating issue or PR to record both active tasks, their owners, base revision, separate branches or worktrees, owned paths, shared contracts, dependencies and acceptance checks. Use the same record for status and handoff.
- Confirm Git status and existing interfaces. Assign one writer to each shared schema, route, migration, registry or roadmap section. Review proposed interface and dependency changes together before downstream work relies on them. The dependent agent records what is blocked and continues independent work. Preserve existing uncommitted changes.
- Each agent records the changed paths, checks, blockers and merge order. Agree on one integration owner, land shared contracts before their consumers, then run targeted regression checks and any required combined type, test and iOS checks. Record results and remaining issues in the coordinating PR.
