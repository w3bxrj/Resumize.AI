---
phase: 10
plan: 2
wave: 1
---

# Plan 10.2: Groq Text-to-JSON Pipeline

## Objective
Implement a robust manual parsing and validation pipeline for Groq models that do not support native `json_schema`.

## Context
- src/lib/ai/analyzeResume.ts

## Tasks

<task type="auto">
  <name>Implement Manual Parsing Logic</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - In `analyzeWithGroq`, use `generateText`.
    - Append "Return ONLY valid JSON. No conversational text." to the prompt.
    - Implement a helper `extractAndParseJSON` that:
      - Cleans markdown code blocks (```json ... ```).
      - Uses `JSON.parse()`.
      - Uses `analysisSchema.parse()` to validate.
  </action>
  <verify>grep "extractAndParseJSON" src/lib/ai/analyzeResume.ts</verify>
  <done>Groq output is manually parsed and validated.</done>
</task>

<task type="auto">
  <name>Implement JSON Repair Retry</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - If `JSON.parse` fails, attempt ONE retry with a specialized "repair" prompt: "The previous output was invalid JSON. Please return ONLY the fixed JSON object matching this schema...".
  </action>
  <verify>grep "repair" src/lib/ai/analyzeResume.ts</verify>
  <done>JSON repair logic is implemented.</done>
</task>

## Success Criteria
- [ ] Groq text output is correctly converted to structured objects.
- [ ] Schema validation ensures output consistency.
- [ ] Transient JSON errors are recovered via retry.
