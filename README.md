# PresetMatrix

Offline-first, cross-platform pro photo editor focused on consistent Lightroom-style outcomes and high-performance batch workflows.

## Current Implementation (v0.1 app)
- Photo Wall default landing view with local import support
- Editor with required controls:
  - Shadow
  - White Balance (Temperature + Tint)
  - Curve
  - Sharpening
- Save current settings as custom preset
- Hover photo card to inspect preset detail and quick-apply alternate presets
- Multi-select batch apply in Photo Wall
- Worker-based heavy processing path for apply, batch, and export tasks
- Export:
  - JPG
  - AVIF (with runtime support detection and fallback notice)

## Stack
- React + Vite + TypeScript
- Web Worker for heavy processing
- Unit tests: Vitest
- E2E/visual tests: Playwright
- CI: GitHub Actions

## Scripts
- `npm run dev`
- `npm run build`
- `npm run typecheck`
- `npm run test`
- `npm run e2e`

## Documentation
- Product requirements: `docs/product/PRD.md`
- User flow and visual design: `docs/product/USER_FLOW_VISUAL_DESIGN.md`
- Technical design: `docs/engineering/TECH_DESIGN.md`
- UAT plan: `docs/engineering/UAT_PLAN.md`
- Marketing plan: `docs/growth/MARKETING_PLAN.md`
- SEO plan: `docs/growth/SEO_PLAN.md`
- Documentation workflow: `docs/operations/DOCS_MAINTENANCE.md`
- Docs index: `docs/README.md`

## Design Assets
- V2 baseline visual prototype: `design/prototype-v2/index.html`
- Logo mark: `design/prototype-v2/assets/logo-mark.svg`
- Logo wordmark: `design/prototype-v2/assets/logo-wordmark.svg`
