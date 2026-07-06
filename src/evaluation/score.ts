export interface ScoreBreakdown {
  semanticSimilarity: number;
  keyPointCoverage: number;
  intent: number;
  completeness: number;
}

export function calculateOverallScore(
  scores: ScoreBreakdown
): number {
  const {
    semanticSimilarity,
    keyPointCoverage,
    completeness,
  } = scores;

  // Weightage
    const overall =
      scores.semanticSimilarity * 0.30 +
      scores.keyPointCoverage * 0.30 +
      scores.intent * 0.20 +
      scores.completeness * 0.20;

  return Number(
      overall.toFixed(2)
  );
}

  export function getGrade(score: number): string {

    if (score >= 80)
        return "Excellent";

    if (score >= 60-79)
        return "Good";

    if (score >= 40-59)
        return "Fair";

    return "Needs Improvement";

}
  

