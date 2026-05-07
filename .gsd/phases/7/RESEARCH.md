# Phase 7 Research: LLM Reliability & Fallback Stability

## Model Hierarchy
We will implement the following fallback sequence:
1. `gemini-2.0-flash` (Primary - fast/cost-effective)
2. `gemini-1.5-flash` (First fallback - high availability)
3. `gemini-1.5-pro` (Last resort - high intelligence, lower rate limits)

## Retry Mechanism
We will use a custom wrapper around `generateObject` or a recursive function that handles specific error codes:
- **429 (Too Many Requests)**: Trigger retry with exponential backoff.
- **5xx (Server Errors)**: Trigger fallback to next model.
- **Timeout**: Trigger fallback.

## Prompt Optimization
To keep tokens low and latency high:
- Trim resume text to the first 4000 characters (most resumes are shorter, but this prevents outliers from breaking the context window or increasing cost).
- Use a minified JSON schema (already handled by Zod, but we'll ensure instructions are concise).

## Exponential Backoff
Initial delay: 1000ms
Factor: 2
Max retries per model: 2

Total possible delay before next model: 1s + 2s = 3s.
Total flow: [Model 1 (3 attempts)] -> [Model 2 (3 attempts)] -> [Model 3 (3 attempts)].
This ensures maximum resilience.
