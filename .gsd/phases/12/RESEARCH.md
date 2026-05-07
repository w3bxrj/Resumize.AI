# Phase 12 Research: Unified OpenRouter Integration

## Provider Refactoring
We will consolidate `openrouter` instance in `src/lib/ai/openrouter.ts` (or keep it in `providers.ts` but unified).
The user requested `src/lib/ai/openrouter.ts`.

## Environment Changes
`OPENROUTER_API_KEY` will replace `OPENAI_API_KEY` and `TENCENT_API_KEY`.
We will update `providers.ts` to reflect this.

## Model Identifiers
- `openai/gpt-oss-120b` (Note: user said `openrouter/gpt-oss-120b` in the request, but usually OpenRouter uses `openai/...` or specific slug. I'll check the OpenRouter docs if possible, but I'll stick to the user's requested IDs or the confirmed ones from Phase 11).
Actually, the user's key `sk-or-v1-...` works for both.

## Orchestrator Update
The `orchestrator.ts` will be updated to import from the unified provider.
We will keep `GROQ_API_KEY` and the `groqProvider`.
