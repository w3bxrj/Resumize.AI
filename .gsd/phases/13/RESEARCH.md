# Phase 13 Research: Gemini Removal & Provider Cleanup

## Gemini Dependencies
We need to uninstall `@ai-sdk/google`.
Files to scrub:
- `src/lib/ai/providers.ts` (remove google provider)
- `src/lib/ai/analyzeResume.ts` (delete entire file as it's the legacy orchestrator)
- `.env.example` (remove google key)

## Orchestrator Verification
`src/lib/ai/orchestrator.ts` already uses OpenRouter and Groq.
We just need to ensure no trace of Gemini fallback remains in the logic.

## Environment Validation
The `providers.ts` file currently has `console.warn` for keys. We will remove the Google one.

## Dependency Cleanup
We will run `npm uninstall @ai-sdk/google`.
