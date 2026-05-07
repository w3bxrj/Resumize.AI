---
phase: 11
plan: 1
wave: 1
---

# Plan 11.1: Multi-Model Orchestration Engine

## Objective
Establish the foundation for parallel multi-model execution and create the new OpenRouter-based providers.

## Context
- src/lib/ai/providers.ts
- src/lib/ai/orchestrator.ts [NEW]
- .env.example

## Tasks

<task type="auto">
  <name>Configure OpenRouter Providers</name>
  <files>src/lib/ai/providers.ts, .env.example</files>
  <action>
    - Add `OPENAI_API_KEY` to `.env.example`.
    - In `providers.ts`, initialize an `openrouter` instance using `@ai-sdk/openai` pointing to `https://openrouter.ai/api/v1`.
    - Export `gptModel` (`openai/gpt-oss-120b:free`) and `tencentModel` (`tencent/hy3-preview:free`).
  </action>
  <verify>grep "openrouter" src/lib/ai/providers.ts</verify>
  <done>Providers are configured for the hiring panel.</done>
</task>

<task type="auto">
  <name>Implement Parallel Orchestrator</name>
  <files>src/lib/ai/orchestrator.ts</files>
  <action>
    - Create `orchestrator.ts` that exports `analyzeWithPanel`.
    - Use `Promise.allSettled()` to launch:
      - `analyzeWithGroq`
      - `analyzeWithGPT`
      - `analyzeWithTencent`
    - Include a global timeout for the panel (e.g. 45s).
    - Collect and log results (successes and failures).
  </action>
  <verify>Test-Path src/lib/ai/orchestrator.ts</verify>
  <done>Orchestrator can run multiple models in parallel.</done>
</task>

## Success Criteria
- [ ] Multiple providers are correctly initialized.
- [ ] Orchestrator successfully executes parallel requests.
- [ ] Individual model failures are handled gracefully.
