# Phase 9 Research: AI Reliability & Configuration Hotfix

## Gemini Model ID
The error "models/gemini-1.5-flash is not found for API version v1beta" suggests that the Vercel AI SDK (or the Google provider) expects a specific format. 
Actually, `gemini-1.5-flash` is correct, but sometimes the SDK needs `models/gemini-1.5-flash` or just the name depending on the version. 
According to recent Vercel AI SDK docs, `google('gemini-1.5-flash')` is standard. 
However, if the user is seeing this error, it might be due to:
- Wrong API key.
- Wrong model string.
- API version mismatch.

We will try updating to `google('gemini-1.5-flash')` explicitly or ensuring the provider is initialized with the API key correctly.

## Groq API Key
The `GROQ_API_KEY` must be added to `.env.local` and `.env.example`. 
The `groqProvider` should be initialized with the key if it's not automatically picked up from `process.env.GROQ_API_KEY`.

## Error Masking
The `POST` handler in `src/app/api/extract/route.ts` already has some masking, but it needs to be more robust and synchronized with the orchestrator.

## Orchestrator Fixes
- Ensure Gemini retry logic handles common transient errors.
- Ensure Groq fallback is triggered for ANY fatal Gemini error after retries.
- Add startup validation for API keys.
