---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: Text Extraction API

## Objective
Create a stateless Next.js App Router API endpoint that accepts a file upload (PDF/DOCX/TXT) and extracts its text content using robust libraries.

## Context
- .gsd/phases/2/RESEARCH.md

## Tasks

<task type="auto">
  <name>Install Parsing Dependencies</name>
  <files>package.json</files>
  <action>
    - Run `npm install pdf-parse mammoth` to install the parsing libraries.
    - Run `npm install -D @types/pdf-parse` for TypeScript support (mammoth types usually included or available via `@types/mammoth`).
  </action>
  <verify>grep '"pdf-parse"' package.json</verify>
  <done>Dependencies are installed successfully.</done>
</task>

<task type="auto">
  <name>Create Extraction API Route</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Create a `POST` handler that parses `request.formData()`.
    - Extract the `file` from the form data.
    - Read the file into a Buffer (`await file.arrayBuffer()`).
    - Based on the file type (`file.type` or `file.name`), use `pdf-parse` for PDFs, `mammoth.extractRawText` for DOCX, or standard decoding for TXT.
    - Return the extracted text in a JSON response: `{ text: "..." }`. Include error handling.
  </action>
  <verify>cat src/app/api/extract/route.ts</verify>
  <done>The API route correctly handles different file types and returns text.</done>
</task>

## Success Criteria
- [ ] Dependencies `pdf-parse` and `mammoth` are installed.
- [ ] The `/api/extract` POST endpoint successfully returns text from a given file Buffer.
