---
phase: 10
plan: 1
wave: 1
---

# Plan 10.1: Branched Provider Orchestration

## Objective
Refactor the AI orchestrator to support different generation modes (native vs text-to-JSON) based on provider capabilities.

## Context
- src/lib/ai/analyzeResume.ts
- src/lib/ai/providers.ts

## Tasks

<task type="auto">
  <name>Update Gemini Model ID</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - Update `GEMINI_MODEL` to `gemini-1.5-flash-latest`.
    - Clean up the model list for Groq: `llama-3.3-70b-versatile`, `llama-3.1-70b-versatile`, `llama-3.1-8b-instant`.
  </action>
  <verify>grep "gemini-1.5-flash-latest" src/lib/ai/analyzeResume.ts</verify>
  <done>Gemini model ID is updated.</done>
</task>

<task type="auto">
  <name>Implement Branched Dispatcher</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - Split `analyzeResume` into `analyzeWithGemini` (using `generateObject`) and `analyzeWithGroq` (using `generateText`).
    - The main `analyzeResume` function should try Gemini first, then fallback to the Groq chain.
  </action>
  <verify>grep "analyzeWithGemini" src/lib/ai/analyzeResume.ts</verify>
  <done>Dispatcher is branched by provider capability.</done>
</task>

## Success Criteria
- [ ] Gemini and Groq paths are decoupled.
- [ ] Gemini uses native structured output.
- [ ] Groq is prepared for manual parsing.
