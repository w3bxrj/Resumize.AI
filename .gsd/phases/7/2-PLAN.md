---
phase: 7
plan: 2
wave: 1
---

# Plan 7.2: Server-side Error Handling & Performance

## Objective
Optimize prompt size and standardize server-side error responses to prevent sensitive data leakage and reduce latency.

## Context
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Prompt Optimization & Content Trimming</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Trim `extractedText` to a maximum of 6000 characters before sending to LLM.
    - Remove redundant whitespace and newlines from extracted text to save tokens.
    - Standardize the error response structure to only return `error: string` and `status: number` to the client.
  </action>
  <verify>grep "slice(0, 6000)" src/app/api/extract/route.ts</verify>
  <done>Prompt size is optimized and error responses are clean.</done>
</task>

<task type="auto">
  <name>Robust Error Masking</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Wrap the entire route in a try-catch that masks specific provider errors.
    - If all models fail, return a 503 status with the message: "AI systems are currently busy. Retrying analysis...".
    - Log the actual stack trace to the server console for debugging.
  </action>
  <verify>grep "503" src/app/api/extract/route.ts</verify>
  <done>Technical errors are masked with user-friendly messages.</done>
</task>

## Success Criteria
- [ ] No raw stack traces are sent to the client.
- [ ] Resume text is capped at 6000 characters.
- [ ] 503 status code is used for provider overload.
