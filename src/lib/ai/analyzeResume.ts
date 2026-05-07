import { generateObject, generateText } from 'ai';
import { googleProvider, groqProvider } from './providers';
import { getSystemPrompt, getUserPrompt } from './prompts';
import { analysisSchema } from '../schema';

const GEMINI_MODEL = 'gemini-1.5-flash-latest';
const GROQ_MODELS = [
  'llama-3.3-70b-versatile',
  'llama-3.1-70b-versatile',
  'llama-3.1-8b-instant'
];

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Extracts and parses JSON from a string, handling markdown blocks.
 */
function extractAndParseJSON(text: string) {
  try {
    // 1. Try direct parse
    return JSON.parse(text);
  } catch (e) {
    // 2. Try extract from markdown block
    const match = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
      try {
        return JSON.parse(match[1]);
      } catch (innerE) {
        throw new Error('Failed to parse extracted JSON block');
      }
    }
    
    // 3. Last ditch: find first { and last }
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch (innerE) {
        throw new Error('Failed to parse brace-extracted JSON');
      }
    }
    
    throw new Error('No JSON object found in text output');
  }
}

async function analyzeWithGemini(role: string, text: string) {
  const system = getSystemPrompt(role);
  const prompt = getUserPrompt(text);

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
    throw error;
  }
}

async function analyzeWithGroq(modelName: string, role: string, text: string) {
  const system = getSystemPrompt(role) + "\n\nIMPORTANT: Return ONLY a valid JSON object. Do not include any conversational text or explanations.";
  const prompt = getUserPrompt(text);

  try {
    console.log(`AI Orchestrator: Attempting Groq (${modelName}) via Text-to-JSON`);
    const { text: resultText } = await generateText({
      model: groqProvider(modelName),
      system,
      prompt,
      abortSignal: AbortSignal.timeout(30000),
    });

    const parsed = extractAndParseJSON(resultText);
    const validated = analysisSchema.parse(parsed);
    console.log(`AI Orchestrator: Success with Groq (${modelName})`);
    return validated;
  } catch (error: any) {
    console.error(`AI Orchestrator: Groq (${modelName}) failed:`, error.message || error);
    
    // Simple repair retry logic
    if (error.name === 'ZodError' || error.message.includes('parse')) {
      console.log(`AI Orchestrator: Retrying Groq (${modelName}) with repair prompt...`);
      try {
        const { text: repairedText } = await generateText({
          model: groqProvider(modelName),
          system: "You are a JSON repair specialist. The previous output was invalid or missing fields. Return ONLY a valid JSON object matching the requested schema.",
          prompt: `Role: ${role}\nOriginal Content: ${text.slice(0, 2000)}`,
        });
        const parsed = extractAndParseJSON(repairedText);
        return analysisSchema.parse(parsed);
      } catch (retryError) {
        throw retryError;
      }
    }
    throw error;
  }
}

export async function analyzeResume(role: string, text: string) {
  // 1. Try Gemini (Primary)
  try {
    return await analyzeWithGemini(role, text);
  } catch (error: any) {
    // Retry once if Gemini is busy
    const status = error?.status || error?.statusCode;
    if (status === 429 || status === 503) {
      console.log(`AI Orchestrator: Retrying Gemini once...`);
      await wait(1000);
      try {
        return await analyzeWithGemini(role, text);
      } catch (retryError) {
        console.error("AI Orchestrator: Gemini retry failed.");
      }
    }
  }

  // 2. Fallback to Groq Chain
  console.warn(`AI Orchestrator: Gemini unavailable or failed. Switching to Groq Chain.`);
  
  for (const modelName of GROQ_MODELS) {
    try {
      return await analyzeWithGroq(modelName, role, text);
    } catch (error: any) {
      // Try next Groq model
      continue;
    }
  }

  throw new Error('All AI providers (Gemini and Groq) failed to respond.');
}
