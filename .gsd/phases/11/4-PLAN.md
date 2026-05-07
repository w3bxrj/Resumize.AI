---
phase: 11
plan: 4
wave: 2
---

# Plan 11.4: Cinematic Panel UI

## Objective
Update the frontend to reflect the parallel orchestration and show model-specific committee states.

## Context
- src/app/page.tsx
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Update API for Orchestrator</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Replace `analyzeResume` with `analyzeWithPanel` from `orchestrator.ts`.
    - Update response to include any panel status info if needed.
  </action>
  <verify>grep "analyzeWithPanel" src/app/api/extract/route.ts</verify>
  <done>API uses the new hiring panel orchestrator.</done>
</task>

<task type="auto">
  <name>Implement Committee Loading States</name>
  <files>src/app/page.tsx</files>
  <action>
    - Update the `loadingStages` to include committee-specific members.
    - Animate text changes that show which model is doing what.
    - Add a "Synthesizing Committee Insights..." final stage.
  </action>
  <verify>grep "Committee Member" src/app/page.tsx</verify>
  <done>UI feels like a cinematic hiring panel.</done>
</task>

## Success Criteria
- [ ] UI clearly communicates that multiple models are working.
- [ ] Transition to composite result feels seamless.
- [ ] Final output is correctly rendered.
