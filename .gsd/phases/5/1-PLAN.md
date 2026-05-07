---
phase: 5
plan: 1
wave: 1
---

# Plan 5.1: AI Perception & Loading Experience

## Objective
Implement a multi-stage loading experience that simulates deep AI processing and update the AI schema to include transferable skills.

## Context
- src/app/page.tsx
- src/app/api/extract/route.ts
- src/lib/schema.ts

## Tasks

<task type="auto">
  <name>Update Schema & Prompt</name>
  <files>src/lib/schema.ts, src/app/api/extract/route.ts</files>
  <action>
    - Update `analysisSchema` in `src/lib/schema.ts` to include `transferableSkills: z.array(z.string())`.
    - Update the system prompt in `src/app/api/extract/route.ts` to explicitly identify transferable skills the candidate has that are relevant to the target role.
  </action>
  <verify>grep "transferableSkills" src/lib/schema.ts</verify>
  <done>The AI backend now returns transferable skills.</done>
</task>

<task type="auto">
  <name>Implement Multi-Stage Loading</name>
  <files>src/app/page.tsx</files>
  <action>
    - Add a new state `loadingStage` (e.g., 'uploading', 'extracting', etc.).
    - In `handleGenerate`, implement a sequence of timers that update `loadingStage` while the API call is in flight.
    - Ensure the UI displays these stages with a smooth progress bar or text transition.
    - Stages: Uploading Resume, Extracting Experience, Analyzing Role Match, Generating Improvements, Finalizing Recommendations.
  </action>
  <verify>grep "loadingStage" src/app/page.tsx</verify>
  <done>The loading experience feels multi-staged and intelligent.</done>
</task>

## Success Criteria
- [ ] AI results include "Transferable Skills".
- [ ] The user sees a sequence of processing stages during the analysis.
