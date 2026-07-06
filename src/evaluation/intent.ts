const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Refund: [
    "refund",
    "refunded",
    "reimbursement",
    "return"
  ],

  Billing: [
    "payment",
    "invoice",
    "billing",
    "charged",
    "charge"
  ],

  "Password/Login": [
    "password",
    "login",
    "reset",
    "account",
    "sign in"
  ],

  Shipping: [
    "shipping",
    "shipment",
    "delivery",
    "tracking",
    "courier",
    "package"
  ],

  Account: [
    "account",
    "profile",
    "delete",
    "update"
  ],

  Subscription: [
    "subscription",
    "plan",
    "renew",
    "upgrade",
    "downgrade"
  ],

  "Feature Request": [
    "feature",
    "request",
    "product",
    "integration"
  ],

  "Bug Report": [
    "bug",
    "issue",
    "error",
    "investigate",
    "problem"
  ],

  Meeting: [
    "meeting",
    "demo",
    "schedule",
    "call"
  ],

  General: [
    "thank",
    "support",
    "help"
  ]
};

export function intentScore(
  category: string,
  generatedReply: string
): number {

  const keywords = CATEGORY_KEYWORDS[category];

  if (!keywords) {
    return 0;
  }

  const reply = generatedReply.toLowerCase();

  const found = keywords.some(keyword =>
    reply.includes(keyword)
  );

  return found ? 100 : 0;
}