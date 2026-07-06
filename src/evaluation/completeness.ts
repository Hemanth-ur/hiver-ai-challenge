function containsAny(text: string, words: string[]): boolean {
  return words.some(word => text.includes(word));
}

export function completenessScore(reply: string): number {

  const text = reply.toLowerCase();

  let score = 0;

  // Greeting
  if (
    containsAny(text, [
      "hi",
      "hello",
      "dear"
    ])
  ) {
    score += 25;
  }

  // Resolution
  if (
    containsAny(text, [
      "refund",
      "processed",
      "reset",
      "updated",
      "resolved",
      "checked",
      "reviewed"
    ])
  ) {
    score += 25;
  }

  // Next steps / Timeline
  if (
    containsAny(text, [
      "business days",
      "please",
      "shortly",
      "within",
      "next",
      "contact"
    ])
  ) {
    score += 25;
  }

  // Closing
  if (
    containsAny(text, [
      "thank",
      "regards",
      "best",
      "let us know"
    ])
  ) {
    score += 25;
  }

  return score;
}