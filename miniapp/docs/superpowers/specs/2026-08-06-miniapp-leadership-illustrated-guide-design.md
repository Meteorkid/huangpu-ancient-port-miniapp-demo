# Mini Program leadership illustrated guide design

> Date: 2026-08-06
> Status: approved for written-spec review

## Objective

Create a polished Word document titled “古港新韵文化导览小程序功能说明与建设成果” for project reporting and leadership review. The guide must explain the first-release Mini Program clearly, combine concise management-level conclusions with real interface screenshots, and distinguish completed capabilities from later plans.

## Audience and reading task

The primary readers are project leaders and reviewers who need to understand, within a short reading time:

- why the Mini Program is being built and whom it serves;
- what users can do in the current first release;
- how bilingual interpretation, study tasks, local knowledge, privacy, and content rights are handled;
- what has been validated online and technically;
- what remains subject to备案, field verification, authorization, or later development.

The document is not a button-by-button training manual or a source-code handover. Technical detail is included only when it supports confidence in delivery quality, security, compliance, and future extensibility.

## Deliverable

- Primary output: one visually verified `.docx` file.
- Working title: `古港新韵文化导览小程序功能说明与建设成果.docx`.
- Target length: approximately 14–18 pages, adjusted during layout review to avoid cramped pages or artificial blank space.
- Language: main narrative in Chinese; important product terms, bilingual functions, and selected interface explanations retain corresponding English wording where it helps demonstrate the bilingual result.
- Only the final DOCX is delivered. Rendered page images and temporary QA files remain internal.

## Visual system

The document uses a restrained visual system derived from the Mini Program interface:

- deep teal for primary headings and navigation cues;
- terracotta for section numbers, highlights, and figure labels;
- warm cream and pale green for callouts and summary panels;
- professional Chinese body typography with a clear heading hierarchy;
- generous margins, readable line spacing, page numbers, and consistent figure captions.

The first page uses an approved project-owned heritage photograph as the visual anchor, followed by the title, subtitle, version date, and a concise status label. The document avoids decorative third-party icons, stock photography, and AI-generated imagery.

## Screenshot and image policy

The guide uses only current, verifiable, and authorized visuals:

1. Capture the current first-release build from WeChat Developer Tools for the home, Explore, Smart Guide, Study Walk, Profile, heritage detail, and route detail pages.
2. Do not reuse screenshots that display removed location-compass, 3D, placeholder story, or other non-release capabilities.
3. Use only images registered as approved project-owned or approved-licensed assets in the Mini Program media registry.
4. Include the latest preview QR code as the final online-result figure, with a note that it corresponds to the current preview build and a later build requires a newly generated code.
5. Every screenshot and photograph receives a short factual caption. Cropping may remove unrelated desktop chrome but must not alter the interface content.

## Content architecture

### 1. Cover and executive overview

The cover establishes the product identity. The following executive overview summarizes the project in four management-friendly points: cultural interpretation, bilingual service, study support, and compliant first-release delivery.

### 2. Project background, positioning, and audiences

Explain the heritage-tourism and study context, the non-commercial cultural-guide positioning, and the three supported audiences: ordinary visitors, primary and secondary school learners, and international students. State that the first release focuses on cultural information and self-guided learning rather than ticketing, booking, paid training, or travel-agency services.

### 3. Current first-release result

Present the five-tab information architecture and the release boundary. A compact status panel identifies completed capabilities, disabled capabilities, and external review status without overstating备案 completion.

### 4. Home and core navigation

Use the current home screenshot to explain the product identity, bilingual switch, audience-mode switch, recommended starting points, route recommendation, and three quick entrances. Explain how the home page reduces the decision burden for first-time visitors.

### 5. Heritage exploration and place details

Use Explore and heritage-detail screenshots to explain category browsing, map/list fallback, approved images, heritage summaries, learning prompts, related routes, favorites, and safe empty-state behavior. Copy must avoid implying official scenic-area affiliation or unsupported protection status.

### 6. Suggested routes and manual checkpoints

Explain the 30-, 60-, and 90-minute routes, sequential checkpoints, manual arrival confirmation, restart behavior, and device-local progress. State explicitly that the first release does not request location or compass information and does not provide turn-by-turn navigation.

### 7. Source-checked Smart Guide

Use the current Smart Guide screenshot to explain the 30 bilingual reviewed knowledge entries, topic and keyword discovery, exact reviewed-question matching, source display, structured refusal for unsupported questions, and in-memory local processing. Do not call the current function remote AI or generative AI.

### 8. Study Walk and audience-specific experience

Explain task grouping, observation prompts, completion state, visitor/learner/international-student adaptations, and the value of turning passive browsing into guided observation. Include a short example learning path without presenting an invented school curriculum as an approved course.

### 9. Profile, preferences, and privacy

Use the Profile screenshot to explain language, audience mode, reduced motion, favorites, completed tasks, route progress, and the clear-local-activity-data action. Accurately state which preferences are retained and that the first release does not request account, phone, location, contacts, camera, microphone, or payment information.

### 10. Bilingual and interaction design

Summarize unified Chinese/English content, safe Chinese fallback, reusable navigation labels, restrained motion, touch feedback, readable cards, empty states, and audience-mode consistency. This section explains design quality rather than promising formal accessibility certification.

### 11. Content governance and rights protection

Explain the content-service boundary, source-checked knowledge, HTTPS citation links, fail-closed media registry, project-owned photography, rights metadata, and the rule that unapproved media is not displayed or packaged. Avoid reproducing third-party web copy or unapproved attachments.

### 12. Technical architecture and extensibility

Provide one concise architecture diagram or layered explanation covering pages/components, content service, validated local state, reviewed knowledge, rights-controlled media, and gated future services. Emphasize native WeChat Mini Program implementation and replaceable content-service boundaries without exposing unnecessary source-code detail.

### 13. Quality verification and online result

Report only verified facts from the latest build: real AppID preview success, package size of 1,213,053 bytes (about 1.2 MB), 129 automated tests passing, JavaScript/JSON/diff checks passing, no first-release location permission, remote guide disabled, and unpublished modules explicitly excluded from packaging. Include the preview QR code and label备案 as pending platform review.

### 14. Next-stage roadmap

Separate future work into clear prerequisites:

- field coordinate verification and iOS/Android device regression before any location guidance;
- security, privacy, domain, content, and expert review before any controlled AI service;
- rights, optimization, loading, device, and interaction validation before any 3D model release;
- continued editorial review, authorized media replacement, operational maintenance, and filing follow-up.

The roadmap must not imply that these capabilities are already available.

## Fact boundary

The guide may state only facts supported by the current code, test results, Developer Tools output, approved assets, and existing project documentation. It must not claim:

-备案 approval before the platform returns an approved result;
-现场 coordinate verification without signed evidence;
- active location, compass, remote generative AI, 3D, story-event registration, payment, booking, or user-account capabilities;
- official government or scenic-area affiliation;
- heritage protection grades not confirmed by project sources or on-site notices.

## Production workflow

1. Load the bundled document runtime and select the business-report design preset.
2. Capture current release screenshots and verify that each screenshot matches the registered-page release boundary.
3. Draft the Chinese narrative from the current content service, configuration, tests, and approved design documents.
4. Generate the DOCX with real heading styles, numbering, deliberate figure placement, captions, headers, footers, and explicit table geometry where tables are genuinely useful.
5. Render every page to PNG using the document skill renderer.
6. Inspect every rendered page at full size for clipping, overflow, missing glyphs, inconsistent image sizes, weak page breaks, and excessive blank space.
7. Iterate until the latest render has no visible defects, then run structural and accessibility checks appropriate to images, headings, and tables.
8. Deliver the final DOCX and record the completed task in Obsidian.

## Acceptance criteria

- The document is understandable to a leader without requiring a live demonstration.
- Current features and future plans are visually and verbally separated.
- All seven key release pages are represented or explained with current screenshots.
- All screenshots and project photographs are current, approved, and correctly captioned.
- The five primary functions, bilingual experience, study value, privacy boundary, content governance, technical result, and roadmap are explained in sufficient detail.
- The final DOCX passes full render-and-visual inspection with no clipping, overlap, broken tables, missing glyphs, or awkward page breaks.
- No unverifiable备案, location, AI, 3D, rights, or official-affiliation claim appears in the document.
