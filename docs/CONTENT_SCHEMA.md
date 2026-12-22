# Content schema requirements

These requirements guide future schema changes. Consult [current architecture](../ARCHITECTURE.md) and existing content contracts first. Preserve stable IDs, content versions, prior progress and multilingual relationships.

## Provenance

Every lesson, question, case, illustration, anatomical model and dataset needs a retrievable provenance record. Reuse shared source records by stable reference.

| Area | Required metadata |
|---|---|
| Identity | Unique ID, title, medical specialty, content version, language, original or adapted status |
| Source | Name, original URL, author or organization, publication date, last verification date, DOI or PMID when available |
| Rights | License identifier and URL, commercial use permission, modification permission, AI-processing permission, required attribution |
| Review | Scientific review status, reviewer identity when applicable |

Record unknown values explicitly. Keep retrieval date and upstream release or revision when importing. Link each medical claim to supporting evidence and record the exact item and rights for each asset. Preserve upstream anatomical identifiers alongside local IDs.

## Clinical cases

Require learning objectives, patient demographics, chief complaint, relevant history, vital signs, physical examination, relevant labs, imaging findings when applicable, differential diagnosis, educational decision points, correct and incorrect answer explanations, supporting references, difficulty, specialty, applicable guideline version and jurisdiction, and medical review status.

Use verified literature and applicable clinical guidance. Label fictional cases and synthetic findings as simulated. Avoid identifiable patient data and fabricated published cases. Frame the experience as education and preserve the role of professional clinical judgment.

## Learning engine pilot

`src/content/learning-pilots.json` contains two development-only records. Add activities by stable ID and set the lesson's `start` to the first ID. Use `next` on sequential activities and an explicit destination or `null` for every decision option. Omit `next` to finish a sequential branch. The validator rejects cycles, missing references and unreachable activities. Increment the version when changing a learner's path, assessment, or review content.

Use `choice`, `flashcard`, `matching`, `drag`, `hotspot`, `anatomy`, `decision` and `laboratory` activity records. Both locales are required. The pilot resolves hotspots on the existing skeleton plate and 3D targets on the existing heart model. A new question can use either asset by ID. A new asset family needs a viewer adapter and an attribution record. The runtime lesson record links to existing provenance via its versioned origin and source URLs. Complete editorial provenance and clinical review are required before publication.

The native player reuses the app's SQLite checkpoint, FSRS scheduler, skeleton plate and Expo GL viewer. H5P's branching format was considered as a reference. Its branch content runs through H5P libraries, while the pilot needs to reuse native Medora components and local progress. [H5P Branching Scenario](https://github.com/h5p/h5p-branching-scenario) · [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/)
