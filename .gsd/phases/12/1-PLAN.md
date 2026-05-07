---
phase: 12
plan: 1
wave: 1
---

# Plan 12.1: OpenRouter Provider Consolidation

## Objective
Unify the OpenRouter configuration and clean up environment variables.

## Context
- .env.example
- src/lib/ai/providers.ts
- src/lib/ai/openrouter.ts [NEW]

## Tasks

<task type="auto">
  <name>Update Environment Variables</name>
  <files>.env.example, src/lib/ai/providers.ts</files>
  <action>
    - Replace `OPENAI_API_KEY` with `OPENROUTER_API_KEY` in `.env.example`.
    - Update validation in `providers.ts` to check for `OPENROUTER_API_KEY`.
  </action>
  <verify>grep "OPENROUTER_API_KEY" .env.example</verify>
  <done>Environment variables are unified.</done>
</task>

<task type="auto">
  <name>Create Unified OpenRouter Client</name>
  <files>src/lib/ai/openrouter.ts</files>
  <action>
    - Initialize a unified `openrouter` client using `@ai-sdk/openai` with OpenRouter's baseURL.
    - Export helper functions or constants for `gptModel` and `tencentModel`.
  </action>
  <verify>Test-Path src/lib/ai/openrouter.ts</verify>
  <done>Unified client is created.</done>
</task>

## Success Criteria
- [ ] Single API key used for all OpenRouter models.
- [ ] Provider logic is centralized.
