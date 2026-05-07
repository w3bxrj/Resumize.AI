import { z } from 'zod';

export const analysisSchema = z.object({
  fitScore: z.number().min(0).max(100).describe('A score from 0 to 100 indicating how well the resume matches the target role.'),
  missingSkills: z.array(z.string()).describe('A list of important skills or keywords missing from the resume for this role.'),
  tailoredImprovements: z.array(z.string()).describe('A list of actionable improvements the user should make to their resume.'),
  bulletRewrites: z.array(z.object({
    original: z.string().describe('An original bullet point from the resume that is weak.'),
    suggested: z.string().describe('A stronger, metric-driven rewrite of the original bullet.'),
    reasoning: z.string().describe('Brief explanation of why the new bullet is better.')
  })).describe('A list of 2-3 bullet point rewrites.'),
  transferableSkills: z.array(z.string()).describe('A list of skills the candidate has that are valuable for this role, even if not an exact match.'),
  transitionalRoles: z.array(z.object({
    role: z.string().describe('An adjacent or intermediate role that fits the candidate profile.'),
    reasoning: z.string().describe('Why this role is a good transition for the candidate.')
  })).describe('2-3 suggested transitional or adjacent roles.'),
  verdict: z.string().describe('A summary statement of the overall candidate potential.'),
  overallIntegrityScore: z.number().describe('A score indicating how well the claims are supported by the document.'),
  groundingClaims: z.array(z.object({
    claim: z.string(),
    sourceType: z.string(),
    confidence: z.enum(['high', 'medium', 'low']),
    evidence: z.string(),
    reasoning: z.string(),
  })).describe('Evidence grounding for the candidate profile.')
});

export type AnalysisOutput = z.infer<typeof analysisSchema>;
