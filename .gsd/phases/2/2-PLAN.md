---
phase: 2
plan: 2
wave: 2
---

# Plan 2.2: Connect Frontend Extraction

## Objective
Wire the frontend `page.tsx` to upload the selected file to the new `/api/extract` endpoint and verify the extracted text.

## Context
- src/app/page.tsx
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Integrate Frontend API Call</name>
  <files>src/app/page.tsx</files>
  <action>
    - Update `handleGenerate` in `page.tsx`.
    - Create a `FormData` object and append the `file`.
    - `POST` to `/api/extract`.
    - Await the response and temporarily log the extracted `text` to the console (the LLM call will replace this in Phase 3).
    - If the API fails, log the error and transition the status back to `idle` so the user isn't stuck.
  </action>
  <verify>grep "/api/extract" src/app/page.tsx</verify>
  <done>Frontend correctly posts to the API route.</done>
</task>

## Success Criteria
- [ ] Frontend successfully uploads the file to the backend.
- [ ] The extracted text string is successfully logged to the browser console.
