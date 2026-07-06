import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env";

const ai = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,
});

export async function generateReply(email: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
You are a professional customer support agent.

Write a helpful, empathetic, and concise email reply.

Customer Email:
${email}
`,
  });

  return response.text ?? "";
}