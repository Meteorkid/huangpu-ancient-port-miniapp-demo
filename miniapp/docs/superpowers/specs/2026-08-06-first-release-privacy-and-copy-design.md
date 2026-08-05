# First-release privacy and copy design

> Date: 2026-08-06
> Status: approved direction, pending written-spec review

## Objective

Prepare the first public review build of “古港新韵文化导览” without claiming or requesting capabilities that have not completed field or device validation. The released Mini Program must match the备案 description: a non-commercial bilingual cultural guide and study tool with no ticketing, travel-agency, paid training, remote generative AI, 3D runtime, or location navigation.

## Release boundary

The first release includes:

- bilingual heritage introductions, approved project-owned images, themed walking routes, study tasks, favorites, preferences, and route progress;
- the source-checked local guide knowledge base and structured refusals;
- local-only storage for language, audience mode, reduced-motion preference, favorites, completed tasks, and route progress;
- an in-app bilingual privacy explanation and a clear local-data deletion action.

The first release excludes:

- `getLocation`, compass-based bearing, coordinate distance, and any claim of field-verified navigation;
- the 3D model card, model download, CDN runtime, and 3D hotspot interaction;
- remote AI requests and any generative-AI claim;
- placeholder oral histories, placeholder activities, draft dates, registration links, or unreviewed interview material.

The field-validation data, scripts, tests, and unpublished 3D assets remain in the repository for later work but do not enter the user-visible release path or Mini Program package.

## Application configuration

- Keep the real AppID and `urlCheck: true`.
- Remove `permission.scope.userLocation` and `requiredPrivateInfos: ["getLocation"]` from `app.json` for the first release.
- Remove `pages/landmark-guide/index` from the registered page list. With `ignoreUploadUnusedFiles: true`, its unreachable implementation must not be uploaded.
- Remove `pages/stories/index` from the registered page list and remove its home-page portal because every current story/activity record is explicitly a draft or placeholder.
- Update the global and home navigation identity to “古港新韵文化导览”; references to the destination itself continue to use the proper content name “黄埔古港”.
- Replace project and sitemap descriptions that call the release a Demo with formal, factual descriptions.

## User-visible feature gating

`landmarkGuideAvailable` must mean “available in the current release,” not merely “a draft guide record exists.” The content service will return `false` until the linked guide has a valid reviewed field report and is navigation-ready. Heritage details and route steps must therefore omit location-navigation buttons in the first release.

The 3D model is not rendered from any first-release page. Draft model metadata and provenance remain auditable in the repository, but users must not see a “preparing” product card.

The local guide remains available because it uses only the published source-checked knowledge set. Remote guide configuration stays disabled and the client sends no identity, location, or conversation history.

## Privacy design

The profile page receives a bilingual “Privacy and local data” section that states:

- no account, phone number, precise location, contact, camera, microphone, or payment information is requested in the first release;
- language, audience mode, reduced-motion preference, favorites, completed tasks, and route progress are stored only on the current device;
- local guide questions are processed against the packaged source-checked knowledge base and are not uploaded;
- the existing clear action deletes favorites, task completion, and route progress while preserving non-personal display preferences, with the exact retained items stated before confirmation.

No custom consent modal is added because the first release does not invoke a WeChat privacy API. The MP后台隐私保护指引 must declare only the processing that exists in the submitted build. When field validation later passes, location permission and the official WeChat privacy-authorization event flow must be introduced in a separate reviewed release before `getLocation` is restored.

## Copy audit

All user-visible strings in registered pages and shared components will be checked for:

1. complete Chinese and English variants;
2. consistency with the registered identity “古港新韵文化导览”;
3. removal of “Demo”, “sample”, “placeholder”, “待补充”, “准备中”, “BETA”, and claims about future functionality;
4. no implication of official scenic-area affiliation;
5. no unsupported historical conclusion or copied third-party prose;
6. no promise of precise navigation, ticketing, booking, paid teaching, online registration, remote AI, or active 3D;
7. concise labels that fit existing layouts.

The stories/activity page and its home portal are excluded from the first release because no current record is approved publication content. Its draft source stays in the repository for later editorial review but does not enter the package. Approved heritage and route content stays available.

## Data flow

1. Pages request localized data only through `services/content-service.js`.
2. Content service filters release-visible features and localizes `zh`/`en` fields.
3. Local state service validates and stores only prefixed, device-local keys.
4. The guide service answers from packaged, published knowledge; remote networking stays disabled.
5. No first-release code path calls location, compass, model download, identity, media capture, payment, or registration APIs.

## Error and fallback behavior

- Invalid page parameters continue to return bilingual empty states.
- Storage write failures continue to show a non-blocking localized error.
- Missing or unapproved media remains fail-closed; every release-visible card must have an approved image or a neutral non-promissory fallback.
- Unsupported guide questions return the existing structured “insufficient material” response rather than generated content.
- Unverified coordinates remain inaccessible even when a user constructs an old landmark-page URL; removing the page from `app.json` prevents it from becoming a registered route.

## Verification

Automated checks will cover:

- `app.json` has no location permission, private-info declaration, or landmark page;
- all registered page navigation targets resolve and no visible control links to the removed page;
- no registered page or visible content contains forbidden draft/release wording;
- the privacy section exists in both languages and accurately lists stored/deleted data;
- remote AI remains disabled and no release path exposes 3D or unverified navigation;
- existing media-rights, content-integrity, local-state, guide-safety, and route tests continue to pass.

Final validation consists of `node --test tests/*.test.js`, JavaScript/JSON syntax checks, package cleanup, package-content inspection, and a WeChat Developer Tools compile and preview with the real AppID.

## Out-of-scope evidence

No field-validation report will be created in this work because no iOS/Android现场 evidence exists. Location stays disabled until a later visit records the required waterfront, lane, entrance, permission-fallback, and compass-interference checks with reviewer sign-off.
