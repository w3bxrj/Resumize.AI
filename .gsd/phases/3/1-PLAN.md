---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: AI Backend Integration

## Objective
Integrate the Vercel AI SDK into the Next.js API route to analyze the extracted resume text against the selected role, returning a strictly typed JSON object based on a Zod schema.

## Context
- .gsd/phases/3/RESEARCH.md
- src/lib/schema.ts
- src/app/api/extract/route.ts

## Tasks

<task type="auto">
  <name>Install AI Dependencies</name>
  <files>package.json</files>
  <action>
    - Run `npm install ai @ai-sdk/google zod`
  </action>
  <verify>grep '"zod"' package.json</verify>
  <done>The required AI and schema validation libraries are installed.</done>
</task>

<task type="auto">
  <name>Refactor Schema to Zod</name>
  <files>src/lib/schema.ts</files>
  <action>
    - Import `z` from `zod`.
    - Define and export `analysisSchema` mapping exactly to the previous `AnalysisOutput` interface:
      - `fitScore` (number, 0-100)
      - `missingSkills` (array of strings)
      - `tailoredImprovements` (array of strings)
      - `bulletRewrites` (array of objects with `original`, `suggested`, `reasoning`)
    - Export the TypeScript type using `z.infer<typeof analysisSchema>`.
  </action>
  <verify>cat src/lib/schema.ts</verify>
  <done>The schema exports a valid Zod object.</done>
</task>

<task type="auto">
  <name>Implement `generateObject` in API</name>
  <files>src/app/api/extract/route.ts</files>
  <action>
    - Import `generateObject` from `ai` and `google` from `@ai-sdk/google`.
    - Import `analysisSchema` from `src/lib/schema.ts`.
    - After the existing text extraction logic, extract the `role` from the `formData`.
    - Call `generateObject` with the `google('gemini-2.5-flash')` model.
    - Provide a system prompt instructing the AI to act as an expert technical recruiter analyzing the resume text for the specified role.
    - Pass the extracted text as the user prompt.
    - Pass `analysisSchema` as the `schema`.
    - Return `NextResponse.json({ text: extractedText, analysis: result.object })`.
  </action>
  <verify>grep "generateObject" src/app/api/extract/route.ts</verify>
  <done>The API route successfully invokes the LLM and returns the structured analysis.</done>
</task>

## Success Criteria
- [ ] Dependencies are installed.
- [ ] `schema.ts` is converted to Zod.
- [ ] The API route executes the LLM call and returns a structured JSON object matching the schema.
