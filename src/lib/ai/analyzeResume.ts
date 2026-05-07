import { generateObject } from 'ai';
import { googleProvider, groqProvider } from './providers';
import { getSystemPrompt, getUserPrompt } from './prompts';
import { analysisSchema } from '../schema';

const GEMINI_MODEL = 'gemini-1.5-flash-002'; // Use explicit version to avoid alias issues
const GROQ_MODELS = [
  'llama-3.3-70b-versatile',
  'mixtral-8x7b-32768'
];

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function analyzeResume(role: string, text: string) {
  const system = getSystemPrompt(role);
  const prompt = getUserPrompt(text);

  // 1. Try Gemini (Primary)
  try {
    console.log(`AI Orchestrator: Attempting Gemini (${GEMINI_MODEL})`);
    const { object } = await generateObject({
      model: googleProvider(GEMINI_MODEL),
      schema: analysisSchema,
      system,
      prompt,
      abortSignal: AbortSignal.timeout(30000),
    });
    return object;
  } catch (error: any) {
    console.error(`AI Orchestrator: Gemini failed:`, error.message || error);
    
    // Retry Gemini once if it's a rate limit or server error
    const status = error?.status || error?.statusCode;
    if (status === 429 || status === 500 || status === 503) {
      console.log(`AI Orchestrator: Retrying Gemini once...`);
      await wait(1000);
      try {
        const { object } = await generateObject({
          model: googleProvider(GEMINI_MODEL),
          schema: analysisSchema,
          system,
          prompt,
          abortSignal: AbortSignal.timeout(30000),
        });
        return object;
      } catch (retryError: any) {
        console.error(`AI Orchestrator: Gemini retry failed:`, retryError.message || retryError);
      }
    }
  }

  // 2. Fallback to Groq
  console.warn(`AI Orchestrator: Gemini unavailable or failed. Switching to Groq.`);
  
  for (const modelName of GROQ_MODELS) {
    try {
      console.log(`AI Orchestrator: Attempting Groq (${modelName})`);
      const { object } = await generateObject({
        model: groqProvider(modelName, { structuredOutputs: false }),
        schema: analysisSchema,
        system,
        prompt,
        abortSignal: AbortSignal.timeout(30000),
      });
      console.log(`AI Orchestrator: Success with Groq (${modelName})`);
      return object;
    } catch (error: any) {
      console.error(`AI Orchestrator: Groq (${modelName}) failed:`, error.message || error);
      // Try next Groq model
      continue;
    }
  }

  throw new Error('All AI providers (Gemini and Groq) failed to respond.');
}
