import { google } from '@ai-sdk/google';
import { groq } from '@ai-sdk/groq';

if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
  console.warn('WARNING: GOOGLE_GENERATIVE_AI_API_KEY is missing from environment.');
}

if (!process.env.GROQ_API_KEY) {
  console.warn('WARNING: GROQ_API_KEY is missing from environment.');
}

export const googleProvider = google;
export const groqProvider = groq;
