---
phase: 5
plan: 3
wave: 2
---

# Plan 5.3: Component Polish & Information Hierarchy

## Objective
Finalize the UI polish by improving buttons, selection states, and condensing the information hierarchy.

## Context
- src/app/page.tsx
- src/app/globals.css

## Tasks

<task type="auto">
  <name>Polish Interaction States</name>
  <files>src/app/page.tsx, src/app/globals.css</files>
  <action>
    - **Generate Button**: Add a stronger gradient, a subtle "shimmer" effect, and a clear loading state with an icon. Ensure it feels like the primary CTA.
    - **Role Selection**: Enhance the `.selected` state with a more vibrant border and a slight "pop" (transform scale). Add a subtle "check" icon when selected.
  </action>
  <verify>grep "shimmer" src/app/globals.css</verify>
  <done>Buttons and selection states feel tactile and premium.</done>
</task>

<task type="auto">
  <name>Information Hierarchy & Summarization</name>
  <files>src/app/page.tsx</files>
  <action>
    - **Summary Card**: Create a compact top-level summary section that gives the "bottom line" immediately.
    - **Collapsible Reasoning**: Wrap the `reasoning` in bullet rewrites in a collapsible container (e.g., `<details>` or custom toggle) to reduce visual noise.
    - **Spacing & Layout**: Audit all padding and margins to ensure the "demo" feel is tight and professional.
  </action>
  <verify>grep "details" src/app/page.tsx || grep "summary" src/app/page.tsx</verify>
  <done>Information is presented in a clear, hierarchical manner.</done>
</task>

## Success Criteria
- [ ] Generate button looks like a high-end AI trigger.
- [ ] Information overload is reduced via summarization and collapsing.
- [ ] Overall UI feels demo-ready.
