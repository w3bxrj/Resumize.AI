---
phase: 11
plan: 2
wave: 1
---

# Plan 11.2: Specialized Model Integration

## Objective
Implement specialized analysis logic and prompts for each member of the "Hiring Panel".

## Context
- src/lib/ai/orchestrator.ts
- src/lib/ai/prompts.ts

## Tasks

<task type="auto">
  <name>Implement Specialized Prompts</name>
  <files>src/lib/ai/prompts.ts</files>
  <action>
    - Create `getGroqSystemPrompt`, `getGPTSystemPrompt`, and `getTencentSystemPrompt`.
    - Groq: Focus on technical extraction and metric-driven rewrites.
    - GPT: Focus on strategic fit and career trajectory.
    - Tencent: Focus on impact, readability, and communication style.
  </action>
  <verify>grep "getGroqSystemPrompt" src/lib/ai/prompts.ts</verify>
  <done>Prompts are specialized for the panel.</done>
</task>

<task type="auto">
  <name>Implement Individual Model Fetchers</name>
  <files>src/lib/ai/orchestrator.ts</files>
  <action>
    - Implement `analyzeWithGroq`, `analyzeWithGPT`, and `analyzeWithTencent` within the orchestrator.
    - Use `generateText` + manual parsing for models that may have JSON schema issues (Groq/OpenRouter free models).
  </action>
  <verify>grep "analyzeWithGPT" src/lib/ai/orchestrator.ts</verify>
  <done>Individual panel members are functional.</done>
</task>

## Success Criteria
- [ ] Each model has a unique persona and focus.
- [ ] Output from all models follows the standard analysis schema.
- [ ] Parsing is resilient across different provider outputs.
