import { createOpenAI } from '@ai-sdk/openai';

/**
 * Unified OpenRouter client using the OpenAI-compatible SDK.
 */
export const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

// Model Identifiers
export const gptModel = openrouter('openrouter/gpt-oss-120b');
export const tencentModel = openrouter('tencent/hunyuan-t1-preview');
