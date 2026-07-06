import { generateReply } from "./llm/client";
import { EmailExample, Prediction } from "./types";

export async function generatePredictions(
  emails: EmailExample[]
): Promise<Prediction[]> {

  const predictions: Prediction[] = [];

  for (const email of emails) {

    console.log(`Generating reply for Email ${email.id}...`);

    const generatedReply =
      await generateReply(email.email);

    predictions.push({
      id: email.id,
      category: email.category,
      email: email.email,
      expectedReply: email.expectedReply,
      generatedReply,
      keyPoints: email.keyPoints,
    });

  }

  return predictions;
}