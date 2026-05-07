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
  } catch (e) {
    const match = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
      try {
        return JSON.parse(match[1]);
      } catch (innerE) {
        throw new Error('Failed to parse extracted JSON block');
      }
    }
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

function synthesizeCompositeResult(results: { provider: string, data: AnalysisOutput }[]): AnalysisOutput {
  const findByProvider = (p: string) => results.find(r => r.provider === p)?.data || results[0].data;

  const groqData = findByProvider('groq');
  const gptData = findByProvider('gpt');
  const tencentData = findByProvider('tencent');

  // Multi-model synthesis
  return {
    fitScore: Math.round(results.reduce((acc, r) => acc + r.data.fitScore, 0) / results.length),
    missingSkills: groqData.missingSkills,
    tailoredImprovements: gptData.tailoredImprovements,
    bulletRewrites: groqData.bulletRewrites,
    transferableSkills: tencentData.transferableSkills,
    transitionalRoles: gptData.transitionalRoles,
    verdict: gptData.verdict,
    overallIntegrityScore: gptData.overallIntegrityScore,
    groundingClaims: gptData.groundingClaims,
  };
}

export async function analyzeWithPanel(role: string, text: string): Promise<AnalysisOutput> {
  console.log("Hiring Panel: Convening committee members (Parallel)...");
  
  const results = await Promise.allSettled([
    analyzeWithGroq(role, text),
    analyzeWithGPT(role, text),
    analyzeWithTencent(role, text)
  ]);

  const successfulResults = results
    .filter((r): r is PromiseFulfilledResult<{ provider: string, data: AnalysisOutput }> => r.status === 'fulfilled')
    .map(r => r.value);

  if (successfulResults.length === 0) {
    const failures = results
      .filter((r): r is PromiseRejectedResult => r.status === 'rejected')
      .map(r => r.reason.message || "Unknown error")
      .join("; ");
    console.error("Hiring Panel: All members failed. Reasons:", failures);
    throw new Error("AI analysis temporarily unavailable");
  }

  console.log(`Hiring Panel: Synthesis starting with ${successfulResults.length} successful inputs.`);
  
  const final = synthesizeCompositeResult(successfulResults);
  return analysisSchema.parse(final);
}
