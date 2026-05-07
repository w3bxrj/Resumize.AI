---
phase: 14
plan: 2
wave: 1
---

# Plan 14.2: Hybrid Extraction Pipeline

## Objective
Build a deterministic extraction layer that feeds into the AI reasoning panel.

## Context
- src/lib/ai/orchestrator.ts
- src/lib/ai/extractors.ts [NEW]

## Tasks

<task type="auto">
  <name>Create Deterministic Extractors</name>
  <files>src/lib/ai/extractors.ts</files>
  <action>
    - Implement regex-based extractors for:
      - Years of experience
      - Quantified metrics (%, $, numbers)
      - Technology keywords
      - Leadership keywords (Managed, Led, Orchestrated)
  </action>
  <verify>Test-Path src/lib/ai/extractors.ts</verify>
  <done>Extractors implemented.</done>
</task>

<task type="auto">
  <name>Integrate Extraction into Orchestrator</name>
  <files>src/lib/ai/orchestrator.ts</files>
  <action>
    - Run extractors BEFORE calling LLMs.
    - Pass extracted data as context to LLM prompts to prevent "mention X" suggestions when X already exists.
  </action>
  <verify># Logs show extracted context being passed</verify>
  <done>Pipeline integrated.</done>
</task>

## Success Criteria
- [ ] No more "suggesting metrics" when metrics already exist.
- [ ] AI reasoning is grounded in deterministic data.
