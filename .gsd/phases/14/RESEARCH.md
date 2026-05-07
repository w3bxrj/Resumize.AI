# Phase 14 Research: Career Intelligence Overhaul

## Scoring Framework
We need a weighted scoring system that replaces the single "Fit Score".
Dimensions:
- **ATS Compatibility**: Formatting, keywords, contact info.
- **Role Match**: Primary skill alignment, experience years.
- **Technical Depth**: Breadth of tech stack, depth in core tools.
- **Readability**: Bullet length, action verbs, clear sections.
- **Impact**: Quantified metrics, leadership signals.

## Hybrid Pipeline
1. **Deterministic Extraction**: Regex/keyword extraction for years of exp, specific tools, and metrics.
2. **AI Reasoning**: Use the extracted data to calculate scores and generate qualitative feedback.

## Schema Changes
`AnalysisOutput` needs to expand to handle multiple scores and more granular feedback.

## Implementation Details
- `scoreAnalysis.ts`: Will be the brain of the scoring engine.
- `orchestrator.ts`: Will manage the multi-stage pipeline (Extract -> Analyze -> Synthesize).
