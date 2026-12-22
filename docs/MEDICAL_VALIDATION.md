# Medical validation and licensing workflow

[Medical content validation records](../MEDICAL_CONTENT_VALIDATION.md) track existing review gaps. [Asset licenses](../ASSET_LICENSES.md) records current assets and attribution. This page owns the publication and licensing policy. Keep one authoritative record per item.

## Release gate

Discover sources → verify source and license → retrieve → extract → transform into structured content → run automated consistency checks → obtain qualified human medical review → obtain editorial approval → publish.

Track `DRAFT`, `SOURCE_VERIFIED`, `LICENSE_VERIFIED`, `PENDING_MEDICAL_REVIEW`, `MEDICALLY_REVIEWED`, `APPROVED`, `PUBLISHED`, `REJECTED` and `OUTDATED`. Use `UNVERIFIED` for claims without verified evidence and `BLOCKED` for unresolved rights. Prevent production release until the version has verified evidence and rights, qualified medical review and approval. Automated checks and AI-generated content require human review. Reassess evidence and approval when source guidance or content changes.

Never invent anatomy, cellular structures, diseases, symptoms, medications, doses, lab values, studies, citations, identifiers or guidelines. Simulated findings must be plausible, sourced and clearly labeled. Use AI to organize, transform, explain, translate or structure material only where the source terms permit that processing.

## Rights review

Before downloading, importing, adapting, AI processing or redistribution, verify permissions for the exact asset, version and intended commercial use, including advertising, subscriptions and premium features. Public access and open access alone confer no reuse permission. Record attribution and upstream notices. Prefer compatible public domain, CC0, CC BY, MIT, Apache 2.0 and BSD. Evaluate CC BY-SA, GPL, AGPL and other copyleft obligations individually. Exclude restricted, noncommercial and incompatible resources unless explicit authorization covers the intended use. Mark unclear rights `BLOCKED` and propose an alternative. Respect authentication, paywalls, access controls and rate limits.

Maintain centralized asset attribution and third-party software license records. When implementing automated ingestion, use `SOURCE_REGISTRY.json` and `ASSET_REGISTRY.json` for machine-readable provenance and `THIRD_PARTY_LICENSES.md` for software notices when needed. Migrate existing authoritative data or derive views from it when adding registries. The candidate catalog is a discovery list.

## Ingestion requirements

Prefer authorized official APIs, downloadable datasets and open repositories. Implement incremental imports, deduplication, asset caching, source version tracking, schema and rights validation, automatic attribution, error handling, rate-limit compliance, source update and broken-link detection, asset optimization and import audit logs. Avoid indiscriminate scraping. Stage imported material for review before it enters any production catalog.
