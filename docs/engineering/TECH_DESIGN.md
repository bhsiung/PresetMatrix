# Technical Design

- Status: Draft v0.3
- Owner: Engineering
- Last Updated: 2026-02-27
- Product Name: PresetMatrix

## 1. Architecture Overview
Single web app codebase with platform wrappers:
- Web browser runtime
- iOS WebView shell
- Android WebView shell

Core editing engine is shared across runtimes with adaptive performance profiles.

## 2. Technology Stack and Constraints
- Language: TypeScript only
- UI: React (vanilla React patterns, no UI framework dependency)
- Build tooling: Vite and Vite ecosystem
- Test framework: Vitest + React Testing Library
- E2E/UAT: Playwright
- Repository and CI/CD: GitHub

Constraints:
- Runtime dependencies should stay minimal and avoid heavy third-party OSS libraries.
- Prefer browser-native APIs and custom modules for image pipeline and editing logic.
- Third-party tooling is allowed for developer workflow and testing (for example: Vite, Vitest, Playwright).

## 3. Runtime Processing Model
- Main thread: UI + visible-size preview rendering only
- Web Workers: full-resolution processing, export jobs, and batch application
- Job queue: cancellable, retry-aware processing pipeline

Preview and full-size behavior:
- While users drag controls, only preview-resolution rendering runs for responsiveness.
- When users apply effects or export, full-size processing runs in workers.
- Main thread never performs full-size processing.

## 4. Image Pipeline
1. Decode source image and extract metadata.
2. Build non-destructive edit parameter stack.
3. Render viewport-sized preview in foreground path.
4. Dispatch full-resolution task to worker queue after apply/commit events.
5. Persist parameters (not destructive pixel overwrite).

Supported v1 edit controls:
- Shadow
- White Balance (temperature + tint)
- Tone Curve
- Sharpening

## 5. Data and Persistence
- Local-first storage for sessions/projects
- Save edit state as parameter graph and history snapshots
- Recovery path for interrupted long sessions

## 6. Batch Editing Design
- Copy settings from source image
- Apply to N selected targets
- Optional per-group include/exclude flags (e.g., color, tone curve, detail)
- Queue and process in worker pool with progress reporting

## 7. XMP Interoperability
- Define mapping between internal parameter schema and XMP fields
- Import path: parse, validate, map, and flag unsupported fields
- Export path: normalize values and emit compatible sidecar metadata

## 8. Export Pipeline
- Standard output: JPG
- Advanced output: AVIF (10-bit HDR-capable target for v1)
- Export execution runs in workers to avoid blocking foreground interactions.

## 9. Frontend Project Structure (Planned)
```
src/
  app/
    routes/
    state/
  features/
    editor/
    presets/
    batch/
    xmp/
  engine/
    pipeline/
    params/
    color/
  workers/
    imageWorker.ts
    batchWorker.ts
  shared/
    types/
    utils/
```

## 10. Performance Strategy
- Keep preview resolution dynamic based on viewport and device class
- Worker pool size derived from hardware concurrency
- Progressive rendering with quick preview first, full render second
- Avoid main-thread blocking operations

## 11. Quality Strategy
- Unit test coverage target: 100% lines, branches, functions, statements.
- Coverage gate enforced in CI; pull requests fail if threshold drops.
- Priority for deterministic pure functions in image param transforms.
- Every feature requires unit tests and at least one Playwright scenario.

## 12. UAT and E2E Test Approach
UAT is defined in [UAT_PLAN.md](/Users/bearhsiung/PresetMatrix/docs/engineering/UAT_PLAN.md).

Playwright requirements:
- Validate all critical user flows (import, edit, batch apply, export, XMP import/export).
- Capture screenshots for key states.
- Run visual regression assertions against approved baseline images.
- Fail build when screenshot delta exceeds threshold.

Visual comparison policy:
- Maintain baseline snapshots per platform viewport profile.
- Use deterministic fixtures and seeded settings to reduce false positives.
- Approve baseline updates only through explicit PR review.

## 13. GitHub Workflow
- Trunk-based workflow with short-lived feature branches.
- Required checks on pull requests:
  - Type check
  - Lint
  - Unit tests with 100% coverage gate
  - Playwright E2E + visual regression
- Conventional PR template with:
  - Scope
  - Test evidence
  - Screenshot diffs (when UI changes)

## 14. Observability
- Track render durations, worker queue depth, cancel/retry counts
- Capture error classes for import/export and render failures

## 15. Open Decisions
- WebGL vs WebGPU rendering default strategy by device tier
- Storage backend selection for large project files
- Exact XMP compatibility matrix and fallback semantics

## 16. Delivery Milestones (Engineering)
- E1: Vite + React + TypeScript foundation and module layout
- E2: Preview pipeline + worker full-size processing split
- E2.1: Implement v1 controls (Shadow, White Balance, Curve, Sharpening)
- E3: Batch processing + queue control
- E4: XMP compatibility layer + JPG/AVIF export path
- E5: Full automated quality gates in GitHub CI

## Changelog
- v0.2: Added stack constraints, processing contract, GitHub workflow, and formal UAT/testing approach.
- v0.3: Added v1 controls and JPG/AVIF export design requirements.
