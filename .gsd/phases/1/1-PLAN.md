---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Foundation & Design System

## Objective
Initialize the Next.js project with Vanilla CSS and set up the core design tokens (colors, gradients, glassmorphism utilities) to match the premium "Zero-Prompt Resume Helper" aesthetic.

## Context
- .gsd/SPEC.md
- .gsd/ROADMAP.md
- .gsd/DECISIONS.md

## Tasks

<task type="auto">
  <name>Initialize Next.js</name>
  <files>package.json, next.config.mjs</files>
  <action>
    - Run `npx create-next-app@latest . --typescript --eslint --app --src-dir --import-alias "@/*" --use-npm --tailwind=false` in non-interactive mode.
    - Note: We explicitly disable Tailwind CSS since we decided on Vanilla CSS.
    - Ensure it runs automatically and overwrites existing setup if necessary (but it should be empty).
  </action>
  <verify>npm run build</verify>
  <done>Next.js app initializes successfully and builds without errors.</done>
</task>

<task type="auto">
  <name>Implement Vanilla CSS Design System</name>
  <files>src/app/globals.css, src/app/layout.tsx</files>
  <action>
    - Clear the default Next.js boilerplate CSS in `src/app/globals.css`.
    - Add CSS variables for a modern, premium dark mode palette (soft backgrounds, subtle gradients, glassmorphism tokens).
    - Implement base utility classes for spacing, typography, and glass effects.
    - Update `layout.tsx` to include an optimal modern font from Google Fonts (e.g., Inter or Outfit). Ensure the font import is kept local through `next/font/google` so the app stays clean and self-contained.
  </action>
  <verify>cat src/app/globals.css | grep -i "var(--"</verify>
  <done>globals.css contains the required design tokens and no Tailwind directives.</done>
</task>

<task type="auto">
  <name>Define Shared Types and Schema</name>
  <files>src/lib/types.ts, src/lib/schema.ts</files>
  <action>
    - Create `src/lib/types.ts` to define the role options (e.g., enum or union types for roles).
    - Create `src/lib/schema.ts` to define the future analysis output shape (Fit Score, Missing Skills, Tailored Improvements, Suggested Bullet Rewrites).
  </action>
  <verify>cat src/lib/types.ts</verify>
  <done>Types and schema files are created with correct interfaces/types.</done>
</task>

## Success Criteria
- [ ] Next.js app is initialized in the root directory.
- [ ] Vanilla CSS design tokens are established in `globals.css`.
- [ ] Shared types and schema are defined.
