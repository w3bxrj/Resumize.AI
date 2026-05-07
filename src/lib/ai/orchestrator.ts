import { generateText } from 'ai';
import { groqProvider } from './providers';
import { gptModel, tencentModel } from './openrouter';
import { getGroqSystemPrompt, getGPTSystemPrompt, getTencentSystemPrompt, getUserPrompt } from './prompts';
import { analysisSchema, type AnalysisOutput } from '../schema';

const GROQ_MODEL = 'llama-3.3-70b-versatile';

const JSON_INSTRUCTIONS = `
IMPORTANT: Your response must be a single, valid JSON object following this structure:
{
  "fitScore": number,
  "missingSkills": string[],
  "tailoredImprovements": string[],
  "bulletRewrites": [{"original": string, "suggested": string, "reasoning": string}],
  "transferableSkills": string[],
  "transitionalRoles": [{"role": string, "reasoning": string}],
  "verdict": string,
  "overallIntegrityScore": number,
  "groundingClaims": [{"claim": string, "sourceType": string, "confidence": "high"|"medium"|"low", "evidence": string, "reasoning": string}]
}
Return ONLY the JSON object. No markdown blocks, no preamble.
`;

/**
 * Extracts and parses JSON from a string, handling markdown blocks.
 */
function extractAndParseJSON(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
      try {
        return JSON.parse(match[1]);
      } catch {
        throw new Error('Failed to parse extracted JSON block');
      }
    }
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        throw new Error('Failed to parse brace-extracted JSON');
      }
    }
    throw new Error('No JSON object found in text output');
  }
}

async function analyzeWithGroq(role: string, text: string) {
  const providerId = "Groq (Llama 3.3)";
  try {
    console.log(`Panel: ${providerId} starting...`);
    const { text: resultText } = await generateText({
      model: groqProvider(GROQ_MODEL),
      system: getGroqSystemPrompt(role) + JSON_INSTRUCTIONS,
      prompt: getUserPrompt(text),
      abortSignal: AbortSignal.timeout(45000),
    });

    console.log(`Panel: ${providerId} response received.`);
    const parsed = extractAndParseJSON(resultText);
    return { provider: 'groq', data: analysisSchema.parse(parsed) };
  } catch (error: any) {
    console.error(`Panel: ${providerId} failed. Error:`, error.message || error);
    throw error;
  }
}

async function analyzeWithGPT(role: string, text: string) {
  const providerId = "OpenRouter (GPT OSS)";
  try {
    console.log(`Panel: ${providerId} starting...`);
    const { text: resultText } = await generateText({
      model: gptModel,
      system: getGPTSystemPrompt(role) + JSON_INSTRUCTIONS,
      prompt: getUserPrompt(text),
      abortSignal: AbortSignal.timeout(45000),
    });

    console.log(`Panel: ${providerId} response received.`);
    const parsed = extractAndParseJSON(resultText);
    return { provider: 'gpt', data: analysisSchema.parse(parsed) };
  } catch (error: any) {
    console.error(`Panel: ${providerId} failed. Error:`, error.message || error);
    throw error;
  }
}

async function analyzeWithTencent(role: string, text: string) {
  const providerId = "OpenRouter (Tencent)";
  try {
    console.log(`Panel: ${providerId} starting...`);
    const { text: resultText } = await generateText({
      model: tencentModel,
      system: getTencentSystemPrompt(role) + JSON_INSTRUCTIONS,
      prompt: getUserPrompt(text),
      abortSignal: AbortSignal.timeout(45000),
    });

    console.log(`Panel: ${providerId} response received.`);
    const parsed = extractAndParseJSON(resultText);
    return { provider: 'tencent', data: analysisSchema.parse(parsed) };
  } catch (error: any) {
    console.error(`Panel: ${providerId} failed. Error:`, error.message || error);
    throw error;
  }
}

/**
 * FIX: Defensive synthesis — gracefully handles 1, 2, or 3 successful providers.
 * Each field falls back through the available results rather than crashing on a
 * missing provider.
 */
function synthesizeCompositeResult(results: { provider: string; data: AnalysisOutput }[]): AnalysisOutput {
  // FIX: Safe lookup — falls back through all results, never assumes a specific provider exists
  const byProvider = (id: string): AnalysisOutput | undefined =>
    results.find(r => r.provider === id)?.data;

  const groqData = byProvider('groq');
  const gptData = byProvider('gpt');
  const tencentData = byProvider('tencent');

  // Prefer each provider's specialty; fall back to any available result
  const fallback = results[0].data;

  return {
    // fitScore: average across all successful providers
    fitScore: Math.round(results.reduce((acc, r) => acc + r.data.fitScore, 0) / results.length),
    // missingSkills: Groq's technical specialty; fall back to any
    missingSkills: (groqData ?? gptData ?? tencentData ?? fallback).missingSkills,
    // tailoredImprovements: GPT's strategic specialty; fall back to any
    tailoredImprovements: (gptData ?? groqData ?? tencentData ?? fallback).tailoredImprovements,
    // bulletRewrites: Groq's technical specialty; fall back to any
    bulletRewrites: (groqData ?? gptData ?? tencentData ?? fallback).bulletRewrites,
    // transferableSkills: Tencent's communication specialty; fall back to any
    transferableSkills: (tencentData ?? groqData ?? gptData ?? fallback).transferableSkills,
    // transitionalRoles: GPT's career strategy specialty; fall back to any
    transitionalRoles: (gptData ?? groqData ?? tencentData ?? fallback).transitionalRoles,
    // verdict: GPT's nuanced summary; fall back to any
    verdict: (gptData ?? groqData ?? tencentData ?? fallback).verdict,
    // integrity: GPT's grounding; fall back to any
    overallIntegrityScore: (gptData ?? groqData ?? tencentData ?? fallback).overallIntegrityScore,
    groundingClaims: (gptData ?? groqData ?? tencentData ?? fallback).groundingClaims,
  };
}

export async function analyzeWithPanel(role: string, text: string): Promise<AnalysisOutput> {
  console.log("Hiring Panel: Convening committee members (Parallel)...");

  const results = await Promise.allSettled([
    analyzeWithGroq(role, text),
    analyzeWithGPT(role, text),
    analyzeWithTencent(role, text),
  ]);

  const successfulResults = results
    .filter((r): r is PromiseFulfilledResult<{ provider: string; data: AnalysisOutput }> => r.status === 'fulfilled')
    .map(r => r.value);

  if (successfulResults.length === 0) {
    const failures = results
      .filter((r): r is PromiseRejectedResult => r.status === 'rejected')
      .map(r => r.reason?.message || "Unknown error")
      .join("; ");
    console.error("Hiring Panel: All members failed. Reasons:", failures);
    throw new Error("AI analysis temporarily unavailable");
  }

  console.log(`Hiring Panel: Synthesis starting with ${successfulResults.length} successful inputs.`);

  const final = synthesizeCompositeResult(successfulResults);
  return analysisSchema.parse(final);
}