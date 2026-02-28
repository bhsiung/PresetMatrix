# Product Requirements Document (PRD)

- Status: Draft v0.2
- Owner: Product
- Last Updated: 2026-02-27
- Product Name: PresetMatrix

## 1. Product Summary
PresetMatrix is an offline-first professional photo editing app using a web codebase delivered in:
- Desktop browser
- iOS native shell (WebView)
- Android native shell (WebView)

It targets professional users who need consistent editing outcomes across desktop and mobile, including high-efficiency batch editing.

## 2. Problem Statement
Professional creators need:
- High-quality offline editing for long sessions
- Consistent visual output across devices
- Fast batch application of edits to many photos
- Interchange with Lightroom-style workflows (XMP)

## 3. Goals
- Deliver pro-grade non-destructive editing without internet dependency
- Provide Lightroom-style outcomes through calibrated preset/filter behavior
- Make batch editing a primary first-class workflow
- Support XMP-compatible import/export for workflow interoperability

## 4. Non-Goals (v1)
- Cloud collaboration and real-time sync
- Social publishing tools
- Generative AI editing
- Full catalog/asset management replacement for Lightroom

## 5. Target Users
- Professional photographers
- Advanced mobile creators
- Users requiring desktop-to-mobile visual consistency

## 6. Core User Stories
- As a pro user, I can edit photos offline for extended sessions.
- As a user, I can apply and tweak presets to get repeatable outcomes.
- As a user, I can copy settings from one photo and batch apply to selected photos.
- As a Lightroom user, I can exchange settings via XMP-compatible files.

## 7. Key Features (v1)
- Non-destructive parameter-based editing pipeline
- Preset/filter system tuned for Lightroom-like outcomes
- Core adjustment controls: `Shadow`, `White Balance`, `Curve`, `Sharpening`
- Batch edit and selective-parameter apply
- Offline-first local workflow
- Worker-based full-resolution processing
- Familiar UI model inspired by Lightroom and Snapseed
- XMP-compatible import/export mapping

## 8. Functional Requirements
- Preview rendering updates interactively while sliders change
- Full-resolution processing runs in workers without blocking UI
- Batch apply supports multi-select and selective setting groups
- User can save/apply custom presets
- User can import/export XMP sidecar-compatible settings
- User can adjust `Shadow`, `White Balance`, `Curve`, and `Sharpening` in editor and presets
- User can export final images as `JPG`
- User can export advanced format optimized for storage and HDR workflows (`AVIF` 10-bit HDR target for v1)

## 9. Performance Requirements
- Main-thread responsiveness preserved during heavy processing
- Perceived preview latency under 50ms on target devices
- Long-session reliability (2+ hours continuous use)

## 10. Risks
- Legal/IP considerations for reverse-engineered filter behavior
- Cross-device performance variance in WebView environments
- XMP edge-case compatibility differences

## 11. Initial Milestones
- M1: Core non-destructive engine + preview rendering
- M2: Preset/filter controls + calibration (including Shadow/White Balance/Curve/Sharpening)
- M3: Batch edit and worker queue
- M4: XMP import/export mapping + JPG/AVIF export pipeline
- M5: Packaging + performance hardening (iOS/Android)

## Changelog
- v0.2: Added required v1 controls (Shadow, White Balance, Curve, Sharpening) and export requirements (JPG + AVIF HDR-capable advanced format).
