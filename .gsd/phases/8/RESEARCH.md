# Phase 8 Research: Multi-Provider AI Reliability Layer

## Provider Hierarchy
1. **Google (Primary)**: `gemini-1.5-flash`
2. **Groq (Secondary)**: `llama-3.3-70b-versatile`

## Package Installation
We need to install `@ai-sdk/groq` to support the Groq provider.

## Centralized Architecture
We will refactor the AI logic into:
- `src/lib/ai/providers.ts`: Exports provider instances (Gemini, Groq).
- `src/lib/ai/analyzeResume.ts`: Orchestrates the multi-provider failover logic.
- `src/lib/ai/prompts.ts`: Centralizes system and user prompts to ensure consistency.

## Failover Strategy
1. **Gemini Attempt 1**: If success, return.
2. **Gemini Retry** (after 1s): If 429/5xx, retry once.
3. **Groq Fallback**: If Gemini fails after retries, switch to `llama-3.3-70b-versatile` on Groq.
4. **Groq Internal Fallback**: If primary Groq model fails, try `deepseek-r1-distill-llama-70b`.

## Structured Output Support
Both providers support `generateObject` with the Vercel AI SDK, ensuring consistent JSON output according to `analysisSchema`.

## Performance Trimming
The resume text will be trimmed to 6000 characters (already implemented in Phase 7, but we'll maintain this in the new architecture).
