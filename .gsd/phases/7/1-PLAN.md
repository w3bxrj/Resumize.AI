---
phase: 7
plan: 1
wave: 1
---

# Plan 7.1: Resilient Model Orchestration

## Objective
Extract model selection and retry logic into a centralized utility to handle Gemini API fallbacks and exponential backoff.

## Context
- src/app/api/extract/route.ts
- src/lib/ai-models.ts [NEW]

## Tasks

<task type="auto">
  <name>Create AI Model Utility</name>
  <files>src/lib/ai-models.ts</files>
  <action>
    - Define `MODELS` hierarchy: `['gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-1.5-pro']`.
    - Implement `generateWithFallback` function that:
      - Iterates through the model list.
      - Implements a retry loop (2 retries per model) with exponential backoff.
      - Catches 429, 500, 503, and timeout errors.
      - Logs failures to server console but keeps client-facing errors clean.
  </action>
  <verify>Test-Path src/lib/ai-models.ts</verify>
  <done>The fallback utility is implemented and ready for integration.</done>
</task>

<task type="auto">
  <name>Integrate Fallback Utility in Route</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Import `generateWithFallback` from `@/lib/ai-models`.
    - Replace the direct `generateObject` call with the new utility.
    - Ensure the system prompt and user prompt are passed correctly.
  </action>
  <verify>grep "generateWithFallback" src/app/api/extract/route.ts</verify>
  <done>The API route is now resilient to model failures.</done>
</task>

## Success Criteria
- [ ] Model hierarchy is respected during failures.
- [ ] Exponential backoff is applied correctly.
- [ ] Route logic is decoupled from specific model names.
