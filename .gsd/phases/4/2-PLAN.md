---
phase: 4
plan: 2
wave: 1
---

# Plan 4.2: Error Handling & Reliability

## Objective
Implement robust error boundaries, client-side validation, and helpful feedback messages to ensure a stable user experience.

## Context
- src/app/page.tsx
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Client-Side Validation</name>
  <files>src/app/page.tsx</files>
  <action>
    - Add file size limit check (e.g., 5MB) before upload.
    - Add extension validation on the client side before triggering the API.
    - Disable the "Generate" button if the role or file is missing (already partially implemented, but ensure state sync is perfect).
  </action>
  <verify>grep "file.size" src/app/page.tsx</verify>
  <done>Invalid files are caught before reaching the server.</done>
</task>

<task type="auto">
  <name>Robust API Error Messages</name>
  <files>src/app/page.tsx, src/app/api/extract/route.ts</files>
  <action>
    - Update the API to return specific error types (e.g., `LIMIT_EXCEEDED`, `PARSE_ERROR`, `API_TIMEOUT`).
    - In the frontend, catch these specific error codes and show user-friendly messages (e.g., "The PDF is too complex to parse" instead of "Failed to process").
    - Implement a timeout catch in `fetch` call to handle Gemini latency spikes.
  </action>
  <verify>grep "switch (error.code)" src/app/page.tsx || grep "error" src/app/page.tsx</verify>
  <done>Errors are handled gracefully with actionable feedback for the user.</done>
</task>

## Success Criteria
- [ ] Large files are rejected with a clear message.
- [ ] API failures show specific, helpful guidance.
- [ ] The application state remains consistent even after an error occurs.
