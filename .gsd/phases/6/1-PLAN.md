---
phase: 6
plan: 1
wave: 1
---

# Plan 6.1: Scalable Role Discovery System

## Objective
Replace the static 4-role selector with a searchable, categorized selection system that supports autocomplete and keyboard navigation.

## Context
- src/app/page.tsx
- src/app/globals.css

## Tasks

<task type="auto">
  <name>Define Role Taxonomy</name>
  <files>src/app/page.tsx</files>
  <action>
    - Create a structured constant `ROLE_CATEGORIES` containing the categories and roles defined in RESEARCH.md.
    - Implement a searchable dropdown or combobox-style UI for role selection.
    - Support "Click to select" for trending/popular roles and "Search" for others.
  </action>
  <verify>grep "ROLE_CATEGORIES" src/app/page.tsx</verify>
  <done>The role taxonomy is integrated into the UI.</done>
</task>

<task type="auto">
  <name>Implement Searchable Selector UX</name>
  <files>src/app/page.tsx, src/app/globals.css</files>
  <action>
    - Replace the `roles.map` section with the new categorized searchable selector.
    - Ensure keyboard navigation (Up/Down/Enter) works for search results.
    - Add a "Trending" section showing 4-5 popular roles for quick one-click selection.
    - Polish the selected state with a glowing border and animated transition.
  </action>
  <verify>grep "placeholder=\"Search for a role...\"" src/app/page.tsx</verify>
  <done>The new role selector is functional and visually premium.</done>
</task>

## Success Criteria
- [ ] Users can search for specific roles from a large list.
- [ ] Role categories are visible for easy discovery.
- [ ] Selected role has a distinct, glowing visual state.
