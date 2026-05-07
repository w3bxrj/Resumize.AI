export interface AnalysisOutput {
  fitScore: number;
  missingSkills: string[];
  tailoredImprovements: string[];
  bulletRewrites: Array<{
    original: string;
    suggested: string;
    reasoning: string;
  }>;
}
