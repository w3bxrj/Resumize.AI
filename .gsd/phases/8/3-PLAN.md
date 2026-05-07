---
phase: 8
plan: 3
wave: 2
---

# Plan 8.3: Reliability Audit & UX Polish

## Objective
Verify the multi-provider implementation and ensure the UI handles extended failover periods gracefully.

## Context
- src/app/page.tsx
- .env.local

## Tasks

<task type="auto">
  <name>Environment & UX Verification</name>
  <files>src/app/page.tsx, .env.local</files>
  <action>
    - Ensure `GROQ_API_KEY` is documented in README/setup notes.
    - Audit the client-side error handling to ensure it remains provider-agnostic.
    - Verify that "AI analysis taking longer than expected..." messages appear if the failover sequence exceeds 10 seconds.
  </action>
  <verify>grep "AI analysis taking longer than expected" src/app/page.tsx</verify>
  <done>UX is polished and environment is ready.</done>
</task>

<task type="auto">
  <name>Final Reliability Verification</name>
  <files>src/lib/ai/analyzeResume.ts</files>
  <action>
    - Manually simulate provider failures by poisoning API keys or model names in `analyzeResume.ts` to confirm Groq takes over when Gemini fails.
    - Check that JSON output is consistent and schema-compliant across both providers.
  </action>
  <verify># Manual verification by inspection</verify>
  <done>Multi-provider reliability is confirmed.</done>
</task>

## Success Criteria
- [ ] Application survives complete Gemini outages.
- [ ] Groq responses are indistinguishable from Gemini in the UI.
- [ ] Reliability is significantly improved.
