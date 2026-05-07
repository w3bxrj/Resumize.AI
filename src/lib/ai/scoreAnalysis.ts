import { type AnalysisOutput } from '../schema';

/**
 * Scores an analysis result based on richness and specificity.
 */
export function scoreAnalysis(analysis: AnalysisOutput): number {
  let score = 0;

  // 1. Richness of Rewrites (30 points)
  if (analysis.bulletRewrites && analysis.bulletRewrites.length > 0) {
    score += Math.min(analysis.bulletRewrites.length * 10, 30);
    
    // Bonus for metric-driven rewrites (checking for % or numbers)
    const hasMetrics = analysis.bulletRewrites.some(r => /%|\d+/.test(r.suggested));
    if (hasMetrics) score += 10;
  }

  // 2. Specificity of Gaps (20 points)
  if (analysis.missingSkills && analysis.missingSkills.length > 0) {
    score += Math.min(analysis.missingSkills.length * 5, 20);
  }

  // 3. Roadmap Quality (30 points)
  if (analysis.transitionalRoles && analysis.transitionalRoles.length > 0) {
    score += 20;
    if (analysis.transitionalRoles.length >= 2) score += 10;
  }

  // 4. Verdict Detail (10 points)
  if (analysis.verdict && analysis.verdict.length > 50) {
    score += 10;
  }

  return score;
}
