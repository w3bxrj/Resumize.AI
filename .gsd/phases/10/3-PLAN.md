---
phase: 10
plan: 3
wave: 2
---

# Plan 10.3: UI Feedback & Reliability Audit

## Objective
Finalize the user experience by providing clear feedback during failover and auditing the entire reliability chain.

## Context
- src/app/page.tsx
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Update Failover UI Messaging</name>
  <files>src/app/page.tsx</files>
  <action>
    - Update the `showLongWaitMessage` text to: "Analyzing with backup AI systems... Please stay with us."
    - Ensure the message is triggered if the request takes > 8 seconds.
  </action>
  <verify>grep "backup AI systems" src/app/page.tsx</verify>
  <done>UI provides helpful failover feedback.</done>
</task>

<task type="auto">
  <name>Final Reliability Audit</name>
  <files>src/lib/ai/analyzeResume.ts, src/app/api/extract/route.ts</files>
  <action>
    - Manually verify the failover from Gemini to Groq by temporarily commenting out Gemini logic.
    - Confirm that `llama-3.3-70b-versatile` text output is parsed correctly.
    - Verify all error status codes (503) are preserved.
  </action>
  <verify># Manual verification</verify>
  <done>System is demo-ready and robust.</done>
</task>

## Success Criteria
- [ ] Failover messaging is clear and encouraging.
- [ ] System remains stable under provider failure simulations.
- [ ] Output quality is maintained across providers.
