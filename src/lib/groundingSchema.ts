import { z } from 'zod';

export const groundingSchema = z.object({
  overallIntegrityScore: z.number().min(0).max(100).describe('A score indicating how well the claims are supported by the document.'),
  claims: z.array(z.object({
    claim: z.string().describe('The specific competency or experience claimed.'),
    sourceType: z.string().describe('e.g. "Direct Mention", "Inferred", "Project-based"'),
    confidence: z.enum(['high', 'medium', 'low']).describe('Confidence level in the evidence.'),
    evidence: z.string().describe('The specific snippet or context from the resume that supports this claim.'),
    reasoning: z.string().describe('Brief explanation of how the evidence supports the claim.')
  })).describe('A list of claims and their grounding evidence.')
});

export type GroundingOutput = z.infer<typeof groundingSchema>;
