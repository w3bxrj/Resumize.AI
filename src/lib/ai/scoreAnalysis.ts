import { type AnalysisOutput } from '../schema';

/**
 * Scores an analysis result based on richness and specificity.
 */
export function scoreAnalysis(analysis: AnalysisOutput): number {
  let score = 0;

  // 1. Richness of Rewrites (30 points)
  if (analysis.rewrite_suggestions && analysis.rewrite_suggestions.length > 0) {
    score += Math.min(analysis.rewrite_suggestions.length * 10, 30);
    
    // Bonus for metric-driven rewrites (checking for % or numbers)
    const hasMetrics = analysis.rewrite_suggestions.some(r => /%|\d+/.test(r.suggested));
    if (hasMetrics) score += 10;
  }

  // 2. Specificity of Gaps (20 points)
  if (analysis.missing_skills && analysis.missing_skills.length > 0) {
    score += Math.min(analysis.missing_skills.length * 5, 20);
  }

  // 3. Roadmap Quality (30 points)
  if (analysis.transitional_roadmap && analysis.transitional_roadmap.length > 0) {
    score += 20;
    if (analysis.transitional_roadmap.length >= 2) score += 10;
  }

  // 4. Verdict Detail (10 points)
  if (analysis.verdict && analysis.verdict.length > 100) {
    score += 10;
  }

  return score;
}
