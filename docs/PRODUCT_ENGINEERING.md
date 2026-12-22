# Product and engineering requirements

[Architecture](../ARCHITECTURE.md) describes the current implementation. [Product vision](../PRODUCT_VISION.md) and [roadmap](../ROADMAP.md) track product direction and sequencing. The capabilities below define target scope.

## Learning engine and modules

Use structured, versioned content to add thousands of lessons through reusable renderers and assessment contracts. Support single-choice, multiple-answer, true/false, flashcards, fill-in-the-blank, matching, drag and drop, image hotspots, anatomical labeling, 3D structure and histology identification, clinical decision trees and simulations, lab result, ECG and medical image interpretation, spaced repetition, adaptive difficulty and knowledge assessments. Avoid topic-specific screens. Preserve content and assessment IDs across compatible revisions.

Separate the learning engine, curriculum, medical content, anatomy, molecular and histology viewers, clinical simulation, gamification, spaced repetition, AI tutor, progress, asset management, ingestion, medical validation, authentication and monetization. Keep SOLID boundaries and simple modules. Encapsulate SQLite and external services with typed interfaces when a concrete consumer needs them. Use the existing design system and avoid oversized components and redundant implementations. Create automated tests for critical behavior.

Use native iOS controls, scalable text, VoiceOver, verified contrast and alternatives to gestures. Check English and Spanish and light and dark appearance. Keep interface translations separate from versioned medical content.

## Curriculum

- Basic sciences — human anatomy, physiology, cellular biology, molecular biology, histology, embryology, genetics, biochemistry, microbiology, immunology, pathology, pharmacology, neuroscience, epidemiology and biostatistics.
- Clinical sciences — internal medicine, cardiology, pulmonology, gastroenterology, neurology, nephrology, endocrinology, hematology, oncology, infectious diseases, dermatology, pediatrics, gynecology and obstetrics, psychiatry, surgery, orthopedics, emergency medicine, radiology, ophthalmology, otolaryngology, anesthesiology, urology, rheumatology and family medicine.

Add specialties and topics through curriculum and content data. Prioritize educational value, including interactive anatomy, molecular labs, physiological simulations, virtual patients, clinical cases, memory practice and gamified progression.

## Biomedical visualization

Prefer existing meshes, segmented medical datasets, biomedical illustrations, microscopy and validated models for bones, muscles, organs, nerves, arteries, veins, lymphatics, cells and microorganisms. Verify anatomy, orientation and laterality. Preserve proportions, original identifiers, spatial relationships, provenance and attribution. Optimize for mobile and convert to GLB/glTF as appropriate. Support selection, isolation, transparency, rotation, zoom, highlighting and standardized labels. Label simplified illustrations as schematic. Avoid arbitrary geometric anatomy where accurate meshes exist. AI-generated anatomy cannot serve as an authoritative reference. Simulations must state their educational scope and represent model behavior honestly.

Evaluate existing in-app code first. Research candidates include Three.js and React Three Fiber for 3D, Mol* and 3Dmol.js for molecules, Cornerstone3D and OHIF Viewer for imaging, vtk.js for scientific visualization, OpenSeadragon for microscopy, glTF Transform for optimization, Reanimated and Rive for motion, FSRS for scheduling, and H5P as an educational interaction reference. The app already declares `ts-fsrs` and `expo-gl`.

## AI tutor

Use retrieval-augmented generation over approved medical content. Cite retrievable sources, explain uncertainty, distinguish established evidence from emerging findings and stay within an educational context. Avoid unsupported clinical advice and fabricated references. When approved evidence is insufficient, state that the information could not be verified.
