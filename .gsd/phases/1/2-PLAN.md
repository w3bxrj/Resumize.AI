---
phase: 1
plan: 2
wave: 2
---

# Plan 1.2: Static UI Shell

## Objective
Build the static UI shell for the single-page flow, featuring progressive disclosure for the upload and role selection areas.

## Context
- .gsd/DECISIONS.md
- src/app/globals.css

## Tasks

<task type="auto">
  <name>Create Main Layout and UI Components</name>
  <files>src/app/page.tsx, src/app/globals.css</files>
  <action>
    - Replace `page.tsx` with a single-page layout structure.
    - Implement a "Hero/Header" section explaining the value proposition.
    - Implement a "Dropzone" UI (static for now) for resume uploads.
    - Implement a "Role Selection" UI (static dropdown or sleek toggle group).
    - Include a placeholder results panel below the upload/role sections to represent the output (Fit Score, Missing Skills, Rewrites) so the progressive disclosure pattern is intact.
    - Apply the glassmorphism and subtle gradients from `globals.css` to make the UI look premium.
  </action>
  <verify>npm run build</verify>
  <done>The main page compiles and renders the static UI shell without errors.</done>
</task>

<task type="checkpoint:human-verify">
  <name>Visual Review</name>
  <files>src/app/page.tsx</files>
  <action>
    - Run the dev server (`npm run dev`).
    - Ask the user to verify the aesthetics (soft glass, spacing, modern feel).
  </action>
  <verify>n/a (human visual check)</verify>
  <done>User explicitly states the design meets the premium standard.</done>
</task>

## Success Criteria
- [ ] The landing page features a clear dropzone and role selector.
- [ ] The UI successfully applies the design system tokens.
- [ ] The user approves the visual direction.
