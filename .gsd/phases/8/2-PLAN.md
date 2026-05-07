---
phase: 8
plan: 2
wave: 1
---

# Plan 8.2: Multi-Provider Failover Orchestration

## Objective
Implement the resilient failover logic that switches between Gemini and Groq providers during API failures.

## Context
- src/lib/ai/analyzeResume.ts [NEW]
- src/lib/ai-models.ts [DELETE]
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Implement Multi-Provider Orchestrator</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - Implement `analyzeResume` function that uses the `providers` and `prompts` modules.
    - Logic:
      1. Try `gemini-1.5-flash` with 1 retry (2 total attempts).
      2. If all Gemini attempts fail with 429, 500, 503, or timeout, fallback to Groq.
      3. Try Groq `llama-3.3-70b-versatile`.
      4. If Groq fails, try `deepseek-r1-distill-llama-70b` as last resort.
    - Normalize the output using `analysisSchema`.
  </action>
  <verify>Test-Path src/lib/ai/analyzeResume.ts</verify>
  <done>The failover orchestrator is implemented.</done>
</task>

<task type="auto">
  <name>Migrate API Route to New Orchestrator</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Import `analyzeResume` from `@/lib/ai/analyzeResume`.
    - Replace `generateWithFallback` with `analyzeResume`.
    - Remove the old `src/lib/ai-models.ts` file once migration is verified.
  </action>
  <verify>grep "analyzeResume" src/app/api/extract/route.ts</verify>
  <done>The API route now uses the multi-provider orchestrator.</done>
</task>

## Success Criteria
- [ ] Gemini-to-Groq failover is functional.
- [ ] Retries and backoff are applied correctly.
- [ ] Codebase is cleaned of legacy fallback logic.
