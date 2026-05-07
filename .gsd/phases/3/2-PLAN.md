---
phase: 3
plan: 2
wave: 2
---

# Plan 3.2: Frontend Dynamic Rendering

## Objective
Update the frontend UI to consume and render the dynamic JSON analysis returned by the backend, replacing the static placeholder data.

## Context
- src/app/page.tsx
- src/lib/schema.ts

## Tasks

<task type="auto">
  <name>Bind State to UI Components</name>
  <files>src/app/page.tsx</files>
  <action>
    - Import the `AnalysisOutput` type from `src/lib/schema.ts`.
    - Add a new state `const [analysis, setAnalysis] = useState<AnalysisOutput | null>(null);`.
    - Update `handleGenerate`: on success, `setAnalysis(data.analysis)`.
    - Modify the "Results Panel" section to render only if `analysis` is available.
    - Render `analysis.fitScore` dynamically.
    - Map over `analysis.missingSkills` to render the skill pills.
    - Map over `analysis.bulletRewrites` to render the "Original" vs "Suggested" blocks. Include the "reasoning" text in a small subtle font below the suggested bullet.
  </action>
  <verify>grep "analysis.fitScore" src/app/page.tsx</verify>
  <done>The UI components are successfully wired to the dynamic analysis state.</done>
</task>

## Success Criteria
- [ ] Uploading a resume and generating feedback displays actual LLM-generated content in the UI.
- [ ] No hardcoded placeholder data remains in the results view.
