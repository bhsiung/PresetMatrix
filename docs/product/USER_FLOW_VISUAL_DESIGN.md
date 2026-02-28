# User Flow and Visual Design

- Status: Draft v0.2
- Owner: Product + Design
- Last Updated: 2026-02-27
- Product Name: PresetMatrix

## 1. Design Direction
Selected direction: premium Apple-inspired clarity with generous spacing.

Decision:
- Use `design/prototype-v2/index.html` as the implementation baseline.
- Use `design/prototype-v2/assets/logo-mark.svg` and `logo-wordmark.svg` as v1 brand assets.
- Keep gradient title treatment for primary section headers and brand text.

Visual traits:
- Style: premium utility, calm and minimal
- Density: more whitespace and clear section breathing room
- Layout behavior: desktop-first with deliberate mobile adaptation

Design tokens (v2 baseline):
- Background primary: `#F4F6FB`
- Background secondary: `#EEF2F8`
- Surface card: `rgba(255,255,255,0.82)`
- Border subtle: `rgba(12,24,46,0.10)`
- Text primary: `#0F1728`
- Text secondary: `#5B667B`
- Accent: `#2F6BFF`
- Accent secondary: `#37B8FF`

Typography direction:
- Display/UI titles: Apple-system style stack (`SF Pro Display` fallback system sans)
- UI/body/controls: Apple-system style stack (`SF Pro Text` fallback system sans)
- Gradient header style for hero/section titles

## 2. Core User Flow
1. App opens directly into local photo wall grid.
2. User browses and selects one photo to start editing.
3. User edits in editor workspace (normal single-photo adjustments).
4. User saves current settings as a named preset.
5. User returns to photo wall and sees updated thumbnail treatment.
6. User hovers a photo to inspect applied preset details and suggested presets.
7. User applies another preset to one photo or batch applies to multiple selected photos.

## 3. Screen A: Photo Wall (Default Entry)
Purpose: local library and action hub.

Layout:
- Top bar:
  - Left: logo + project/session name
  - Center: search (filename, tag, preset name)
  - Right: `Import`, `Batch Apply`, `Presets`, `Settings`
- Left rail:
  - Filter by album/folder
  - Filter by applied preset
  - Filter by edited/unedited
- Main area:
  - Responsive photo grid (4-8 columns desktop, 2-3 mobile)
  - Thumbnail cards show:
    - image
    - filename
    - status chips: `Edited`, `Preset: <name>`
    - quick select checkbox (top-left)

Primary interactions:
- Single click: select card
- Double click (or Enter): open editor
- Shift-select / Cmd-select: multi-select
- Batch action bar appears when `selected_count > 1`

## 4. Screen B: Editor Workspace
Purpose: detailed edit on one image.

Layout:
- Left: tool groups (Light, Color, Effects, Detail)
- Center: canvas with before/after toggle
- Right: histogram + parameter panel + preset quick apply
- Bottom: filmstrip of nearby photos

Interaction rules:
- Slider drag updates preview only (foreground quick path)
- `Apply` triggers full-size worker processing
- `Save as Preset` opens modal:
  - preset name (required)
  - include groups checkboxes
  - `Save` button

## 5. Screen C: Photo Card Hover State (Preset Intelligence)
On hover over a photo in wall grid:
- Overlay panel appears on card/right side:
  - Applied preset name
  - Preset detail summary (key params: exposure, contrast, temperature, curve)
  - List of 3-5 other presets (quick apply buttons)
  - Action: `Open Details`

Behavior:
- Quick apply updates thumbnail preview immediately (low-res)
- Full-size worker job runs in background
- Card shows progress ring if processing

## 6. Screen D: Batch Apply Panel
Entry points:
- Top bar `Batch Apply`
- Multi-select contextual action bar

Panel sections:
- Source:
  - `Use existing preset` or `Use settings from selected source photo`
- Scope:
  - selected photo count summary
  - include/exclude settings groups
- Execution:
  - `Preview on 1 sample`
  - `Apply to N photos`
  - progress + cancel

Post-run:
- Result toast: success count, failed count
- Failed items link to issue list

## 7. Mobile Adaptation (iOS/Android WebView)
- Photo wall remains default first screen.
- Hover actions convert to long-press bottom sheet.
- Editor becomes 3-zone stack:
  - canvas top
  - tool tabs middle
  - controls bottom drawer
- Batch apply as full-screen modal flow.

## 8. Key Components
- `PhotoGrid`
- `PhotoCard`
- `PhotoCardPresetOverlay`
- `SelectionActionBar`
- `EditorCanvas`
- `AdjustmentPanel`
- `PresetSaveModal`
- `BatchApplyPanel`
- `JobProgressBadge`

## 9. Visual States Checklist
- Default, hover, selected, processing, error, disabled
- Light/dark mode decision: v1 dark-first only
- Empty state for no photos
- Empty state for no presets

## 10. First Design Deliverables
1. Low-fi wireframes:
   - Photo wall
   - Editor
   - Photo hover overlay
   - Batch apply panel
2. High-fi static comps:
   - Desktop (1440 width)
   - Mobile (390 width)
3. Interaction prototype:
   - Select -> edit -> save preset -> back to wall -> hover quick apply -> batch apply

## 11. Design Acceptance Criteria
- User reaches first edit action from launch in 2 steps or fewer.
- Preset save and re-apply flow is understandable without onboarding.
- Hover/long-press reveals preset details and quick alternatives.
- Batch apply flow can be completed without opening editor for every target photo.

## Changelog
- v0.2: Accepted V2 premium visual pattern and gradient-title/logo brand system as baseline.
