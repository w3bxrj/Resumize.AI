---
phase: 8
plan: 1
wave: 1
---

# Plan 8.1: Multi-Provider Core Architecture

## Objective
Establish the foundation for multi-provider support by refactoring the AI logic into specialized modules and installing necessary dependencies.

## Context
- src/lib/ai/providers.ts [NEW]
- src/lib/ai/prompts.ts [NEW]
- package.json

## Tasks

<task type="auto">
  <name>Install Groq Provider</name>
  <files>package.json</files>
  <action>
    - Install `@ai-sdk/groq` using `npm install @ai-sdk/groq`.
  </action>
  <verify>npm list @ai-sdk/groq</verify>
  <done>Groq provider is installed.</done>
</task>

<task type="auto">
  <name>Centralize Providers & Prompts</name>
  <files>src/lib/ai/providers.ts, src/lib/ai/prompts.ts</files>
  <action>
    - Create `src/lib/ai/providers.ts` and export initialized Google and Groq provider instances.
    - Create `src/lib/ai/prompts.ts` and export a `getAnalysisPrompt(role, text)` function to ensure consistent prompting across providers.
  </action>
  <verify>Test-Path src/lib/ai/providers.ts</verify>
  <done>AI provider and prompt logic is centralized.</done>
</task>

## Success Criteria
- [ ] `@ai-sdk/groq` is present in dependencies.
- [ ] Providers are exported from a central module.
- [ ] Prompts are unified across providers.
