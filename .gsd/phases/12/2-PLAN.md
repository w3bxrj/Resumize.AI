---
phase: 12
plan: 2
wave: 1
---

# Plan 12.2: Orchestrator Migration

## Objective
Update the AI Hiring Panel orchestrator to use the unified OpenRouter provider.

## Context
- src/lib/ai/orchestrator.ts

## Tasks

<task type="auto">
  <name>Migrate Orchestrator to Unified Provider</name>
  <files>src/lib/ai/orchestrator.ts</files>
  <action>
    - Import `gptModel` and `tencentModel` from the new `openrouter.ts`.
    - Ensure model identifiers match the user's request: `openrouter/gpt-oss-120b` and `tencent/hunyuan-t1-preview`.
    - Verify that Groq still uses `llama-3.3-70b-versatile`.
  </action>
  <verify>grep "from './openrouter'" src/lib/ai/orchestrator.ts</verify>
  <done>Orchestrator is migrated to the unified provider.</done>
</task>

## Success Criteria
- [ ] Panel execution remains parallel.
- [ ] Composite synthesis works with the new provider imports.
- [ ] System remains stable under provider failure simulations.
