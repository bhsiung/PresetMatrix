# UAT Plan

- Status: Draft v0.2
- Owner: Engineering + Product + QA
- Last Updated: 2026-02-27
- Product Name: PresetMatrix

## 1. Scope
This UAT plan covers v1 core features:
- Offline editing session
- Non-destructive adjustments and preview responsiveness
- Worker-based full-size apply/export
- Preset apply and custom preset reuse
- Batch edit to selected photos
- XMP import/export compatibility

## 2. Environments
- Desktop web (latest Chrome stable)
- iOS shell (latest iOS supported target)
- Android shell (latest Android supported target)

## 3. UAT Scenarios and Acceptance Criteria
| ID | Feature | Scenario | Acceptance Criteria | Playwright |
|---|---|---|---|---|
| UAT-01 | Offline-first | User opens app with no internet and edits for 2 hours | Core edit workflows remain available; no network dependency blockers | Yes |
| UAT-02 | Import | User imports supported photo format | Image loads with metadata and appears in editor | Yes |
| UAT-03 | Preview editing | User adjusts exposure/contrast/saturation sliders | Preview updates smoothly without freezing UI | Yes |
| UAT-04 | Full-size apply | User applies effect commit | Full-size processing runs in worker and UI remains responsive | Yes |
| UAT-05 | Export JPG | User exports edited photo as JPG | JPG output file generated successfully with expected dimensions | Yes |
| UAT-06 | Presets | User applies built-in preset and fine-tunes controls | Result updates as expected and values persist | Yes |
| UAT-07 | Custom preset | User saves and reuses custom preset | Preset can be re-applied to another photo consistently | Yes |
| UAT-08 | Batch selection | User selects multiple photos and batch applies settings | Selected photos receive config; excluded params remain unchanged | Yes |
| UAT-09 | Batch progress | User runs large batch and monitors progress | Progress and completion state are visible; user can cancel | Yes |
| UAT-10 | XMP import | User imports Lightroom-compatible XMP | Supported fields mapped correctly; unsupported fields are flagged | Yes |
| UAT-11 | XMP export | User exports XMP after edits | XMP file is produced and re-importable by supported flow | Yes |
| UAT-12 | Session recovery | App is interrupted and reopened | Last saved state is recoverable without data corruption | Yes |
| UAT-13 | Core controls | User adjusts Shadow, White Balance, Curve, and Sharpening | Preview and persisted params reflect each control accurately | Yes |
| UAT-14 | Export AVIF | User exports edited photo as AVIF | AVIF output is generated (or explicit unsupported notice shown on unsupported runtime) | Yes |

## 4. Visual Regression (Design Match)
- Capture snapshots for:
  - Editor initial layout
  - Preset panel state
  - Batch panel state
  - Before/after preview state
- Compare using Playwright screenshot assertions with baseline assets.
- Reject changes exceeding approved threshold unless design update is intentional.
- For release candidates, run Codex image comparison review against approved design references for final visual sign-off.

## 5. Exit Criteria
- All UAT scenarios pass on desktop and mobile shell validation runs.
- No P0/P1 defects open.
- Visual snapshot diffs reviewed and approved.
- 100% unit test coverage gate remains green.

## 6. Evidence Required Per Release
- Playwright run report
- Snapshot diff artifacts
- Unit coverage report
- Defect log and sign-off summary

## Changelog
- v0.2: Added control-specific and JPG/AVIF export UAT coverage.
