---
phase: 13
plan: 1
wave: 1
---

# Plan 13.1: Gemini Decoupling & Uninstallation

## Objective
Remove the physical dependency on Gemini and clean up the environment configuration.

## Context
- package.json
- .env.example
- src/lib/ai/providers.ts

## Tasks

<task type="auto">
  <name>Uninstall Gemini SDK</name>
  <files>package.json</files>
  <action>
    - Run `npm uninstall @ai-sdk/google`.
  </action>
  <verify># No verify command needed, npm will handle it</verify>
  <done>Gemini SDK is uninstalled.</done>
</task>

<task type="auto">
  <name>Clean Environment Config</name>
  <files>.env.example, src/lib/ai/providers.ts</files>
  <action>
    - Remove `GOOGLE_GENERATIVE_AI_API_KEY` from `.env.example`.
    - Remove Google provider initialization and validation from `providers.ts`.
  </action>
  <verify># Manual check</verify>
  <done>Environment is cleaned of Gemini references.</done>
</task>

## Success Criteria
- [ ] `@ai-sdk/google` is removed from dependencies.
- [ ] No Google-related environment variables remain.
