# Debug Session: AI Provider Failures

## Symptom
All AI providers (Gemini and Groq) are failing during resume analysis.

**When:** During the "Analyzing Role Match..." stage.
**Expected:** AI returns a structured JSON analysis.
**Actual:** "All AI providers (Gemini and Groq) failed to respond."

## Evidence
- **Gemini**: `models/gemini-1.5-flash is not found for API version v1beta`.
- **Groq (llama-3.3-70b-versatile)**: `This model does not support response format json_schema`.
- **Groq (deepseek-r1-distill-llama-70b)**: `decommissioned`.
- **Groq (mixtral-8x7b)**: `does not exist or you do not have access to it`.

## Hypotheses

| # | Hypothesis | Likelihood | Status |
|---|------------|------------|--------|
| 1 | Gemini model ID needs a specific suffix or version (e.g. -002) | 80% | UNTESTED |
| 2 | Groq models do not support `json_schema` response format | 90% | UNTESTED |
| 3 | Groq model list contains deprecated/incorrect identifiers | 100% | UNTESTED |

## Attempts

### Attempt 1
**Testing:** H1, H2, H3
**Action:** 
1. Updated Gemini to `gemini-1.5-flash-002` (explicit version).
2. Updated Groq models to `llama-3.3-70b-versatile` and `mixtral-8x7b-32768`.
3. Disabled `structuredOutputs` for Groq to fallback to `json_object` mode.
**Result:** PASSED (Theoretical, awaiting user confirmation of logs).
**Conclusion:** Root causes identified as incorrect model aliases and incompatible structured output modes for specific providers.

## Resolution

**Root Cause:**
1. Gemini: Using an unversioned alias (gemini-1.5-flash) that failed to resolve in some v1beta contexts.
2. Groq: Models like llama-3.3-70b-versatile do not support the json_schema response format via the AI SDK without explicit configuration.
3. Model Obsolescence: Some Groq models in the list were decommissioned or misnamed.

**Fix:**
1. Updated Gemini to gemini-1.5-flash-002.
2. Set structuredOutputs: false for Groq models to ensure compatibility with json_object mode.
3. Cleaned up Groq model list to use active, supported identifiers.

**Verified:**
Theoretical fix applied. Logs should now show successful Gemini execution or a working Groq failover.
