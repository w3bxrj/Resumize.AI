import { generateText } from 'ai';
import { groqProvider, gptModel, tencentModel } from './providers';
import { getGroqSystemPrompt, getGPTSystemPrompt, getTencentSystemPrompt, getUserPrompt } from './prompts';
import { analysisSchema, type AnalysisOutput } from '../schema';
import { scoreAnalysis } from './scoreAnalysis';

const GROQ_MODEL = 'llama-3.3-70b-versatile';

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
  try {
    console.log("Panel: Groq Technical Specialist starting...");
    const { text: resultText } = await generateText({
      model: groqProvider(GROQ_MODEL),
      system: getGroqSystemPrompt(role) + "\n\nIMPORTANT: Return ONLY a valid JSON object.",
      prompt: getUserPrompt(text),
      abortSignal: AbortSignal.timeout(45000),
    });
    const parsed = extractAndParseJSON(resultText);
    return { provider: 'groq', data: analysisSchema.parse(parsed) };
  } catch (error: any) {
    console.error("Panel: Groq failed:", error.message);
    throw error;
  }
}

async function analyzeWithGPT(role: string, text: string) {
  try {
    console.log("Panel: GPT OSS Strategic Consultant starting...");
    const { text: resultText } = await generateText({
      model: gptModel,
      system: getGPTSystemPrompt(role) + "\n\nIMPORTANT: Return ONLY a valid JSON object.",
      prompt: getUserPrompt(text),
      abortSignal: AbortSignal.timeout(45000),
    });
    const parsed = extractAndParseJSON(resultText);
    return { provider: 'gpt', data: analysisSchema.parse(parsed) };
  } catch (error: any) {
    console.error("Panel: GPT failed:", error.message);
    throw error;
  }
}

async function analyzeWithTencent(role: string, text: string) {
  try {
    console.log("Panel: Tencent Impact Reviewer starting...");
    const { text: resultText } = await generateText({
      model: tencentModel,
      system: getTencentSystemPrompt(role) + "\n\nIMPORTANT: Return ONLY a valid JSON object.",
      prompt: getUserPrompt(text),
      abortSignal: AbortSignal.timeout(45000),
    });
    const parsed = extractAndParseJSON(resultText);
    return { provider: 'tencent', data: analysisSchema.parse(parsed) };
  } catch (error: any) {
    console.error("Panel: Tencent failed:", error.message);
    throw error;
  }
}

function synthesizeCompositeResult(results: { provider: string, data: AnalysisOutput }[]): AnalysisOutput {
  const findByProvider = (p: string) => results.find(r => r.provider === p)?.data || results[0].data;

  const groqData = findByProvider('groq');
  const gptData = findByProvider('gpt');
  const tencentData = findByProvider('tencent');

  // Multi-model synthesis: Pick best sections from specialists
  return {
    fit_score: Math.round(results.reduce((acc, r) => acc + r.data.fit_score, 0) / results.length),
    verdict: gptData.verdict, // Strategic verdict from GPT OSS
    strengths: tencentData.strengths, // Readability/Communication from Tencent
    missing_skills: groqData.missing_skills, // Technical gaps from Groq
    rewrite_suggestions: groqData.rewrite_suggestions, // Metric rewrites from Groq
    transferable_skills: tencentData.transferable_skills, // Soft skills from Tencent
    transitional_roadmap: gptData.transitional_roadmap, // Strategy from GPT OSS
  };
}

export async function analyzeWithPanel(role: string, text: string): Promise<AnalysisOutput> {
  console.log("Hiring Panel: Convening all committee members...");
  
  const results = await Promise.allSettled([
    analyzeWithGroq(role, text),
    analyzeWithGPT(role, text),
    analyzeWithTencent(role, text)
  ]);

  const successfulResults = results
    .filter((r): r is PromiseFulfilledResult<{ provider: string, data: AnalysisOutput }> => r.status === 'fulfilled')
    .map(r => r.value);

  if (successfulResults.length === 0) {
    throw new Error("All members of the AI Hiring Panel failed to respond.");
  }

  console.log(`Hiring Panel: Received ${successfulResults.length} successful analyses. Synthesizing composite result...`);
  
  return synthesizeCompositeResult(successfulResults);
}
