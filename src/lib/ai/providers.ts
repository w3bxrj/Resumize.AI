import { google } from '@ai-sdk/google';
import { groq } from '@ai-sdk/groq';

if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
  console.warn('WARNING: GOOGLE_GENERATIVE_AI_API_KEY is missing.');
}

if (!process.env.GROQ_API_KEY) {
  console.warn('WARNING: GROQ_API_KEY is missing.');
}

if (!process.env.OPENROUTER_API_KEY) {
  console.warn('WARNING: OPENROUTER_API_KEY is missing.');
}

// Providers
export const googleProvider = google;
export const groqProvider = groq;
