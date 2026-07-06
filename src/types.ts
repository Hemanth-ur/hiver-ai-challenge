export interface EmailExample {
  id: number;
  category: string;
  difficulty: string;
  email: string;
  expectedReply: string;
  keyPoints: string[];
}

export interface Prediction {
  id: number;
  category: string;
  email: string;
  expectedReply: string;
  generatedReply: string;
  keyPoints: string[];
}

export interface EvaluationResult {

  id: number;

  category: string;

  customerEmail: string;

  generatedReply: string;

  semanticSimilarity: number;

  keyPointCoverage: number;

  intent: number;

  completeness: number;
    
  grade: string;
  
  overall: number;

}