import { createOpenAI } from '@ai-sdk/openai';

if (!process.env.OPENROUTER_API_KEY) {
  console.warn('CRITICAL: OPENROUTER_API_KEY is missing from environment.');
}

/**
 * Unified OpenRouter client using the OpenAI-compatible SDK.
 */
export const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY || '', // Ensure it's at least an empty string to avoid SDK defaults
  headers: {
    'HTTP-Referer': 'https://github.com/google/prompt-wars', // Optional OpenRouter best practice
    'X-Title': 'PromptWars Resume Helper',
  },
});

// Model Identifiers
export const gptModel = openrouter('openai/gpt-oss-120b:free');
export const tencentModel = openrouter('tencent/hy3-preview:free');
