---
phase: 5
plan: 2
wave: 1
---

# Plan 5.2: Staggered Results Reveal & Score Mapping

## Objective
Implement smooth, staggered reveal animations for the results panel and map raw scores to user-friendly fit labels.

## Context
- src/app/page.tsx
- src/app/globals.css

## Tasks

<task type="auto">
  <name>Score Label Mapping</name>
  <files>src/app/page.tsx</files>
  <action>
    - Implement a helper function `getFitLabel(score)` that returns "Weak Match", "Moderate Match", or "Strong Match" based on the score thresholds (0-39, 40-69, 70-100).
    - Update the UI to display this label prominently above or alongside the percentage score.
    - Use color-coding for the labels (e.g., subtle red for weak, blue for moderate, green for strong).
  </action>
  <verify>grep "getFitLabel" src/app/page.tsx</verify>
  <done>Scores are mapped to user-friendly labels.</done>
</task>

<task type="auto">
  <name>Staggered Reveal Animations</name>
  <files>src/app/page.tsx, src/app/globals.css</files>
  <action>
    - Update `globals.css` to include a set of stagger delays or a more robust `fade-in-up` utility.
    - In `page.tsx`, apply incrementing `animationDelay` to the main sections of the results panel (Summary -> Skills -> Improvements -> Rewrites).
    - Implement the "Transferable Skills" section in the UI.
  </action>
  <verify>grep "animationDelay" src/app/page.tsx</verify>
  <done>The results panel reveals its content with a professional, staggered flow.</done>
</task>

## Success Criteria
- [ ] Users see "Strong/Moderate/Weak Match" labels.
- [ ] Results appear sequentially rather than all at once.
