# Phase 10 Research: Robust Multi-Provider AI Repair

## Gemini Model ID
We will use `gemini-1.5-flash-latest` as the primary identifier.

## Groq Structured Output Workaround
Since Groq models fail with `json_schema`, we will:
1. Use `generateText` with Groq.
2. Inject a system instruction: "Return ONLY valid JSON. No conversational text."
3. Implement a manual parser using `JSON.parse` and `zod.safeParse`.
4. Use a regex to extract the JSON block if the model includes any markdown backticks.

## Branched Orchestration
The `analyzeResume` function will become a dispatcher:
- `analyzeWithGemini()`: Uses `generateObject`.
- `analyzeWithGroq()`: Uses `generateText` + Parsing logic.

## Repair Logic
If Groq returns invalid JSON, we can try a simple regex repair or a single retry with a "Fix this JSON" prompt. Given the hackathon context, a robust regex-based extraction is often enough.

## UI Feedback
The frontend will show "Analyzing with backup AI systems..." if it detects a fallback or a long wait. We will trigger this via the `showLongWaitMessage` state.
