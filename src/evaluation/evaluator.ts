import { Prediction, EvaluationResult } from "../types";

import { semanticSimilarity } from "./semantic";
import { keyPointCoverage } from "./keypoints";
import { completenessScore } from "./completeness";
import { intentScore } from "./intent";
import { calculateOverallScore,getGrade} from "./score";


export function evaluatePredictions(
  predictions: Prediction[]
): EvaluationResult[] {

  return predictions.map((prediction) => {

    const semantic =
      semanticSimilarity(
        prediction.expectedReply,
        prediction.generatedReply
      );

    const keyPoints =
      keyPointCoverage(
        prediction.keyPoints,
        prediction.generatedReply
      );

    const intent =
      intentScore(
        prediction.category,
        prediction.generatedReply
      );

    const completeness =
      completenessScore(
        prediction.generatedReply
      );

    const overall =
      calculateOverallScore({
        semanticSimilarity: semantic,
        keyPointCoverage: keyPoints,
        intent,
        completeness,
      });
    const grade =
    getGrade(overall);
   
      return {

    id: prediction.id,

    category: prediction.category,

    customerEmail: prediction.email,

    generatedReply: prediction.generatedReply,

    semanticSimilarity: semantic,

    keyPointCoverage: keyPoints,

    intent,

    completeness,

    overall,

    grade

    };


  });

}