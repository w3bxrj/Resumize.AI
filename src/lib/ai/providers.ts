import { google } from '@ai-sdk/google';
import { groq } from '@ai-sdk/groq';
import { createOpenAI } from '@ai-sdk/openai';

if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
  console.warn('WARNING: GOOGLE_GENERATIVE_AI_API_KEY is missing.');
}

if (!process.env.GROQ_API_KEY) {
  console.warn('WARNING: GROQ_API_KEY is missing.');
}

if (!process.env.OPENAI_API_KEY) {
  console.warn('WARNING: OPENAI_API_KEY (OpenRouter) is missing.');
}

// Providers
export const googleProvider = google;
export const groqProvider = groq;

// OpenRouter (using OpenAI SDK compatibility)
export const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENAI_API_KEY,
});

// Specific Panel Models
export const gptModel = openrouter('openai/gpt-oss-120b:free');
export const tencentModel = openrouter('tencent/hy3-preview:free');
