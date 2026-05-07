---
phase: 7
plan: 3
wave: 2
---

# Plan 7.3: Client-side Resilience & UI Feedback

## Objective
Update the frontend to handle server-side retries gracefully and provide clear feedback to the user during overload situations.

## Context
- src/app/page.tsx

## Tasks

<task type="auto">
  <name>Implement Resilient Loading UI</name>
  <files>src/app/page.tsx</files>
  <action>
    - Update the `handleGenerate` error handler to check for 503 status.
    - If a 503 is received, display a specific "AI is busy, retrying..." toast or message instead of a generic alert.
    - Implement an automatic client-side retry (max 1) if the server reports a temporary busy state.
  </action>
  <verify>grep "503" src/app/page.tsx</verify>
  <done>The UI provides clear feedback during AI overload.</done>
</task>

<task type="auto">
  <name>Final Reliability Audit</name>
  <files>src/app/page.tsx, src/app/api/extract/route.ts, src/lib/ai-models.ts</files>
  <action>
    - Manually verify the fallback chain by temporarily poisoning model names in `lib/ai-models.ts`.
    - Ensure the "Analyze Another Path" button correctly resets all states.
    - Audit all error messages for professional, non-technical language.
  </action>
  <verify>grep "Analyze Another Path" src/app/page.tsx</verify>
  <done>The application is production-grade and resilient.</done>
</task>

## Success Criteria
- [ ] Users see "AI systems are busy" instead of technical errors.
- [ ] Client-side retry logic works for temporary failures.
- [ ] App remains stable under simulated provider failures.
