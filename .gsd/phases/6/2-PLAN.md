---
phase: 6
plan: 2
wave: 1
---

# Plan 6.2: AI Experience Polish & Transitional Role Analysis

## Objective
Enhance the AI perception layer with a pulsing orb and update the analysis backend to include transitional career path recommendations.

## Context
- src/lib/schema.ts
- src/app/api/extract/route.ts
- src/app/page.tsx
- src/app/globals.css

## Tasks

<task type="auto">
  <name>Update Schema & Transitional Logic</name>
  <files>src/lib/schema.ts, src/app/api/extract/route.ts</files>
  <action>
    - Update `analysisSchema` in `src/lib/schema.ts` to include `transitionalRoles: z.array(z.object({ role: z.string(), reasoning: z.string() }))`.
    - Update the system prompt in `src/app/api/extract/route.ts` to identify 2-3 transitional or adjacent roles that fit the candidate's profile.
  </action>
  <verify>grep "transitionalRoles" src/lib/schema.ts</verify>
  <done>The AI now suggests transitional career paths.</done>
</task>

<task type="auto">
  <name>Pulsing AI Orb & Staged Loading v2</name>
  <files>src/app/page.tsx, src/app/globals.css</files>
  <action>
    - Update the loading stages to the 6 stages defined in RESEARCH.md.
    - Implement a "Pulsing AI Orb" component in the loading state that uses CSS radial gradients and a breath-like animation.
    - Ensure smooth fade transitions between the loading stage text.
  </action>
  <verify>grep "orb" src/app/globals.css || grep "orb" src/app/page.tsx</verify>
  <done>The loading experience feels "alive" and highly intelligent.</done>
</task>

## Success Criteria
- [ ] AI orb pulses during analysis.
- [ ] Results include transitional role suggestions.
- [ ] Loading sequence covers career alignment and transitional skills.
