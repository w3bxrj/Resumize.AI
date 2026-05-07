# Phase 11 Research: AI Hiring Panel Architecture

## Parallel Execution
We will use `Promise.allSettled` to execute 3 requests in parallel.
Each request will have its own timeout and specific system prompt.

## OpenAI Compatible Providers
The Vercel AI SDK `openai` provider can be used for both GPT OSS and Tencent by configuring the `baseURL`:
```typescript
import { createOpenAI } from '@ai-sdk/openai';

const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENAI_API_KEY,
});

const gptModel = openrouter('openai/gpt-oss-120b:free');
const tencentModel = openrouter('tencent/hy3-preview:free');
```

## Model Roles & Prompts
- **Groq (Llama 3.3)**: Technical depth. Prompt should emphasize extracting specific skills and suggesting precise bullet point improvements.
- **GPT OSS 120B**: Strategic vision. Prompt should emphasize career growth, missing strategic experiences, and long-term roadmap.
- **Tencent Hunyuan**: Presentation & Soft Skills. Prompt should emphasize clarity, impact, communication style, and cultural/team fit indicators.

## Scoring Engine
`src/lib/ai/scoreAnalysis.ts` will implement a weighted scoring function:
- `schemaCompleteness`: 20%
- `rewriteQuality` (measured by action verbs/metrics): 30%
- `roadmapSpecificity`: 30%
- `verdictNuance`: 20%

## Composite Synthesis
The `compositeFinalAnalysis` will be built by selecting:
- `rewrites` and `gaps` from Groq.
- `roadmap` and `verdict` from GPT OSS.
- `strengths` and `readability` from Tencent.
- `fitScore` will be the average or weighted mean.

## Cinematic UI
The frontend will show model-specific loading states:
- "Committee Member: Groq is evaluating technical depth..."
- "Committee Member: GPT OSS is mapping career strategy..."
- "Committee Member: Tencent is reviewing impact & clarity..."
- "Chief Orchestrator: Synthesizing final committee verdict..."
