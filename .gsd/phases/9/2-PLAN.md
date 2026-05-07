---
phase: 9
plan: 2
wave: 1
---

# Plan 9.2: Orchestrator Resilience & Error Masking

## Objective
Refine the failover logic to be more inclusive of error types and ensure the frontend never sees technical provider logs.

## Context
- src/lib/ai/analyzeResume.ts
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Refine Failover Logic</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - Update `analyzeResume.ts` to trigger Groq fallback for ANY error that Gemini throws after retries.
    - Ensure timeout errors (AbortSignal) also trigger fallback.
    - Standardize logs to show which provider is currently active during a request.
  </action>
  <verify>grep "Falling back to Groq" src/lib/ai/analyzeResume.ts</verify>
  <done>Orchestrator failover is more robust.</done>
</task>

<task type="auto">
  <name>Harden Error Masking</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Ensure the `catch` block in `route.ts` returns a clean JSON error without stack traces or provider-specific strings.
    - Use 503 for all "busy" or "overload" states to signal to the client that a retry is appropriate.
  </action>
  <verify>grep "503" src/app/api/extract/route.ts</verify>
  <done>Frontend is protected from technical errors.</done>
</task>

## Success Criteria
- [ ] Groq fallback is triggered for Gemini timeouts.
- [ ] No stack traces reach the frontend.
- [ ] All overload scenarios return 503.
