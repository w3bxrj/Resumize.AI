---
phase: 9
plan: 1
wave: 1
---

# Plan 9.1: Provider & Environment Fixes

## Objective
Correct the Gemini model identifier, configure the Groq API key, and implement startup validation for environment variables.

## Context
- src/lib/ai/providers.ts
- .env.example [NEW]
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Fix Gemini Model ID & Groq Initialization</name>
  <files>src/lib/ai/providers.ts</files>
  <action>
    - Update `googleProvider` to use `gemini-1.5-flash` (remove "models/" prefix if present).
    - Ensure `groqProvider` is initialized with the Groq API key from `process.env.GROQ_API_KEY`.
    - Add a check at the top level of the file to warn in the console if `GOOGLE_GENERATIVE_AI_API_KEY` or `GROQ_API_KEY` are missing.
  </action>
  <verify>grep "gemini-1.5-flash" src/lib/ai/analyzeResume.ts</verify>
  <done>Gemini model is corrected and Groq is configured.</done>
</task>

<task type="auto">
  <name>Create Environment Template</name>
  <files>.env.example</files>
  <action>
    - Create `.env.example` with placeholders for:
      - `GOOGLE_GENERATIVE_AI_API_KEY`
      - `GROQ_API_KEY`
  </action>
  <verify>Test-Path .env.example</verify>
  <done>Environment template is available.</done>
</task>

## Success Criteria
- [ ] Gemini uses a valid model identifier.
- [ ] Groq API key is picked up from the environment.
- [ ] Missing keys trigger a server-side warning.
