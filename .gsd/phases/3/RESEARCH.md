# Phase 3 Research: AI Integration & Structured Output

## Problem Statement
We need to pass the extracted resume text and the selected role to an LLM, and guarantee that the LLM responds with a strictly structured JSON object (Fit Score, Missing Skills, Bullet Rewrites) that matches our predefined schema.

## Options Considered
1. **Raw API calls (fetch + JSON parse)**:
   - Error-prone. LLMs often wrap JSON in markdown blocks (` ```json `), requiring regex extraction.
   - Requires robust retry logic if the JSON is malformed.

2. **Google Generative AI SDK (`@google/generative-ai`)**:
   - Supports `responseSchema` natively.
   - Good, but standardizing error handling and streaming structured objects is manual.

3. **Vercel AI SDK (`ai` + `@ai-sdk/google` + `zod`)**:
   - The modern standard for Next.js applications.
   - Features `generateObject()` which takes a Zod schema and rigorously enforces the output type.
   - Abstracts away provider-specific quirks and handles JSON parsing automatically.
   - Extremely type-safe.

## Conclusion
We will use the **Vercel AI SDK**. 
- Install `ai`, `@ai-sdk/google`, and `zod`.
- Refactor `src/lib/schema.ts` to export a `zod` schema object.
- Integrate `generateObject` inside `src/app/api/extract/route.ts` to process the text after extraction, returning the final structured JSON in a single API round-trip.
