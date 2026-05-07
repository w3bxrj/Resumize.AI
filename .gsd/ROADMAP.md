# ROADMAP.md

> **Current Phase**: Not started
> **Milestone**: v1.0

## Must-Haves (from SPEC)
- [ ] Resume file upload
- [ ] Target role selection UI
- [ ] AI integration for structured analysis
- [ ] Output dashboard (Fit score, missing skills, rewrites)

## Phases

### Phase 1: Foundation & Scaffold
**Status**: ✅ Complete
**Objective**: Set up the project repository, base framework, design system, and static UI shell.
**Requirements**: REQ-01, REQ-02, REQ-06

### Phase 2: Resume Processing
**Status**: ✅ Complete
**Objective**: Implement file uploading and text extraction logic (stateless).
**Requirements**: REQ-01, REQ-03

### Phase 3: AI Integration & Structured Output
**Status**: ✅ Complete
**Objective**: Connect to an LLM, craft the internal prompts, and parse the structured JSON response (fit score, skills, rewrites).
**Requirements**: REQ-04, REQ-05

### Phase 4: Polish & Launch
**Status**: ✅ Complete
**Objective**: Refine the UI, add loading states/animations, ensure errors are handled gracefully, and deploy.
**Requirements**: REQ-06

### Phase 5: UX Polish & AI Perception Layer
**Status**: ✅ Complete
**Objective**: Transform the MVP into a polished AI product with simulated intelligence stages, staggered reveals, and improved information hierarchy.
**Requirements**: REQ-06

### Phase 6: Intelligent Role Discovery & AI Experience Polish
**Status**: ✅ Complete
**Objective**: Upgrade the role selector to a searchable, categorized system and enhance AI perception with a pulsing orb and transitional career path analysis.
**Requirements**: REQ-06

### Phase 7: LLM Reliability & Fallback Stability
**Status**: ✅ Complete
**Objective**: Implement model fallback hierarchy, exponential backoff retries, and production-grade error handling to ensure 99.9% analysis uptime.
**Requirements**: REQ-07

### Phase 8: Multi-Provider AI Reliability Layer
**Status**: ✅ Complete
**Objective**: Eliminate provider-level failures by implementing a multi-provider architecture using Groq as a fallback for Gemini.
**Requirements**: REQ-07

### Phase 9: AI Reliability & Configuration Hotfix
**Status**: ✅ Complete
**Objective**: Fix Gemini model identifiers, secure environment variables, and ensure graceful failover between providers with polished error masking.
**Requirements**: REQ-07

### Phase 10: Robust Multi-Provider AI Repair
**Status**: ✅ Complete
**Objective**: Implement a branched provider architecture that handles native structured outputs for Gemini and manual text-to-JSON parsing for Groq.
**Requirements**: REQ-07

### Phase 11: AI Hiring Panel Architecture
**Status**: ✅ Complete
**Objective**: Transition from a fallback-based AI system to a parallel "AI Hiring Panel" where multiple models independently analyze resumes and an orchestrator synthesizes the strongest insights into a composite result.
**Requirements**: REQ-07, REQ-08 [NEW]

### Phase 12: Unified OpenRouter Integration
**Status**: ✅ Complete
**Objective**: Streamline the multi-provider architecture by unifying OpenAI and Tencent models under a single OpenRouter configuration.
**Requirements**: REQ-08

### Phase 13: Gemini Removal & Provider Cleanup
**Status**: ✅ Complete
**Objective**: Completely eliminate Gemini dependency and legacy orchestration code to standardize on the modern OpenRouter + Groq Hiring Panel architecture.
**Requirements**: REQ-08

### Phase 14: Career Intelligence Engine (Scoring & Pipeline)
**Status**: ⬜ Not Started
**Objective**: Redesign the scoring logic and extraction pipeline to provide credible, multi-dimensional analysis instead of generic feedback.
**Requirements**: REQ-09 [NEW]

### Phase 15: Recruiter-Grade AI Reasoning
**Status**: ⬜ Not Started
**Objective**: Implement evidence-aware prompts and anti-hallucination logic to ensure feedback is concise, metric-driven, and non-repetitive.
**Requirements**: REQ-10 [NEW]

### Phase 16: Advanced Intelligence Dashboard
**Status**: ⬜ Not Started
**Objective**: Overhaul the results UI with Radar Charts, score breakdowns, and expandable reasoning panels to improve credibility.
**Requirements**: REQ-11 [NEW]
