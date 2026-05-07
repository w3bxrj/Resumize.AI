import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { analysisSchema } from './schema';

const MODELS = [
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-1.5-pro'
];

const MAX_RETRIES_PER_MODEL = 2;
const INITIAL_BACKOFF = 1000;

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateWithFallback({ system, prompt }: { system: string, prompt: string }) {
  let lastError: any = null;

  for (const modelName of MODELS) {
    for (let attempt = 0; attempt <= MAX_RETRIES_PER_MODEL; attempt++) {
      try {
        console.log(`AI Orchestrator: Attempting ${modelName} (Attempt ${attempt + 1}/${MAX_RETRIES_PER_MODEL + 1})`);
        
        const { object } = await generateObject({
          model: google(modelName),
          schema: analysisSchema,
          system,
          prompt,
          // Set a reasonable timeout for each attempt
          abortSignal: AbortSignal.timeout(30000), 
        });

        console.log(`AI Orchestrator: Success with ${modelName}`);
        return object;

      } catch (error: any) {
        lastError = error;
        const status = error?.status || error?.statusCode;
        
        console.error(`AI Orchestrator: Error with ${modelName}:`, error.message || error);

        // If it's a 429 (Rate Limit), retry with backoff
        if (status === 429 && attempt < MAX_RETRIES_PER_MODEL) {
          const delay = INITIAL_BACKOFF * Math.pow(2, attempt);
          console.log(`AI Orchestrator: Rate limited. Retrying in ${delay}ms...`);
          await wait(delay);
          continue;
        }

        // For other errors (5xx, timeouts) or if retries exhausted, fallback to next model
        console.log(`AI Orchestrator: ${modelName} failed. Falling back...`);
        break; 
      }
    }
  }

  throw lastError || new Error('All AI models failed to respond.');
}
