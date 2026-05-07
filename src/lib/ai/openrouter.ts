import { createOpenAI } from '@ai-sdk/openai';

// Debug check for environment variables at runtime
if (typeof process !== 'undefined') {
  if (!process.env.OPENROUTER_API_KEY) {
    console.warn('CRITICAL: OPENROUTER_API_KEY is missing from environment variables.');
  } else {
    console.log('OpenRouter API Key detected (server-side).');
  }
}

/**
 * Unified OpenRouter client using the OpenAI-compatible SDK.
 */
export const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
  headers: {
    'HTTP-Referer': 'https://github.com/google/prompt-wars',
    'X-Title': 'PromptWars Resume Helper',
  },
});

// Model Identifiers - Using :free variants for accessibility
export const gptModel = openrouter('openai/gpt-oss-120b:free');
export const tencentModel = openrouter('tencent/hy3-preview:free');
