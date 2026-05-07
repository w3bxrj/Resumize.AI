---
phase: 11
plan: 3
wave: 2
---

# Plan 11.3: Scoring & Composite Synthesis

## Objective
Implement the logic to evaluate analysis quality and synthesize a composite "best-of" result.

## Context
- src/lib/ai/scoreAnalysis.ts [NEW]
- src/lib/ai/orchestrator.ts

## Tasks

<task type="auto">
  <name>Implement Scoring Engine</name>
  <files>src/lib/ai/scoreAnalysis.ts</files>
  <action>
    - Create `scoreAnalysis` function that evaluates a single analysis object.
    - Factors: richness of rewrites, presence of specific metrics, roadmap length, etc.
  </action>
  <verify>Test-Path src/lib/ai/scoreAnalysis.ts</verify>
  <done>Scoring engine is implemented.</done>
</task>

<task type="auto">
  <name>Implement Composite Synthesis</name>
  <files>src/lib/ai/orchestrator.ts</files>
  <action>
    - Implement `synthesizeCompositeResult` that takes all successful analyses.
    - Logic: Pick the best `gaps/rewrites` from one, `roadmap` from another, etc.
    - Ensure the final result is a valid `AnalysisOutput`.
  </action>
  <verify>grep "synthesizeCompositeResult" src/lib/ai/orchestrator.ts</verify>
  <done>Composite analysis is created from committee members.</done>
</task>

## Success Criteria
- [ ] Scoring accurately reflects analysis depth.
- [ ] Composite result is superior to any single model output.
- [ ] Fallback to the single best result if only one model succeeds.
