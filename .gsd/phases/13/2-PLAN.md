---
phase: 13
plan: 2
wave: 1
---

# Plan 13.2: Legacy Code Removal & Architecture Cleanup

## Objective
Delete legacy orchestration files and ensure the new Hiring Panel is the sole provider of AI insights.

## Context
- src/lib/ai/analyzeResume.ts [DELETE]
- src/lib/ai/orchestrator.ts

## Tasks

<task type="auto">
  <name>Delete Legacy Orchestrator</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - Delete the `src/lib/ai/analyzeResume.ts` file entirely.
  </action>
  <verify># File should be gone</verify>
  <done>Legacy code is removed.</done>
</task>

<task type="auto">
  <name>Final Orchestrator Audit</name>
  <files>src/lib/ai/orchestrator.ts</files>
  <action>
    - Ensure `orchestrator.ts` has no remaining fallback logic that references Gemini.
    - Confirm that all members (Groq, GPT OSS, Tencent) are functional and concurrent.
  </action>
  <verify># Manual code review</verify>
  <done>Modern architecture is clean and robust.</done>
</task>

## Success Criteria
- [ ] Legacy `analyzeResume.ts` is deleted.
- [ ] No Gemini-related logic remains in `orchestrator.ts`.
- [ ] App continues to function correctly using the Hiring Panel.
