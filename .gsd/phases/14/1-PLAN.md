---
phase: 14
plan: 1
wave: 1
---

# Plan 14.1: Scoring Engine & Schema Redesign

## Objective
Implement the weighted scoring framework and update the data schema to support multi-dimensional analysis.

## Context
- src/lib/schema.ts
- src/lib/ai/scoreAnalysis.ts

## Tasks

<task type="auto">
  <name>Update Schema for Multi-Score Analysis</name>
  <files>src/lib/schema.ts</files>
  <action>
    - Expand `analysisSchema` to include:
      - `scores`: { ats, roleMatch, techDepth, readability, impact }
      - `evidence`: { strengths: [], gaps: [] }
      - `seniorityLevel`: string
      - `recruiterConfidence`: number
  </action>
  <verify># Schema validates with new fields</verify>
  <done>Schema updated.</done>
</task>

<task type="auto">
  <name>Implement Weighted Scoring Engine</name>
  <files>src/lib/ai/scoreAnalysis.ts</files>
  <action>
    - Rewrite `scoreAnalysis` to calculate the 5 new score dimensions.
    - Implement weighted logic for different roles (e.g. Kubernetes more important for DevOps).
  </action>
  <verify># Score values are correctly calculated in tests</verify>
  <done>Scoring engine updated.</done>
</task>

## Success Criteria
- [ ] Multiple scores generated for every resume.
- [ ] Type-safe access to new score fields.
