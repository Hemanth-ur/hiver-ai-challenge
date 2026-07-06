# 📧 AI Email Suggested Response System

> Hiver AI Internship Challenge Submission

An end-to-end Generative AI email response system that generates professional customer support replies and evaluates their quality using multiple metrics.

---

# 🚀 Overview

This project generates AI-powered email responses for incoming customer emails and evaluates the quality of each generated response.

Instead of relying on a single similarity score, the evaluation framework combines multiple complementary metrics to produce a more meaningful assessment.

## Features

- 🤖 AI-generated email replies using Google Gemini
- 📂 JSON dataset of customer emails
- 📊 Multi-metric evaluation pipeline
- 📈 Overall weighted scoring
- 📄 Summary report generation
- 🏗 Modular TypeScript architecture

---

# 🏛 Project Architecture

```
                +----------------+
                | emails.json    |
                +--------+-------+
                         |
                         v
                +----------------+
                | Dataset Loader |
                +--------+-------+
                         |
                         v
                +----------------------+
                | Gemini AI Generator  |
                +--------+-------------+
                         |
                         v
                predictions.json
                         |
                         v
                +----------------------+
                | Evaluation Engine    |
                +----------------------+
                  |      |      |     |
                  |      |      |     |
                  v      v      v     v
             Semantic  KeyPts Intent Complete
                  \      |      |     /
                   \     |      |    /
                    \    |      |   /
                     +---+------+--+
                             |
                             v
                    Overall Weighted Score
                             |
                             v
                     evaluation.json
                             |
                             v
                       report.json
```

---

# 📁 Project Structure

```
.
├── data/
│   └── emails.json
│
├── output/
│   ├── predictions.json
│   ├── evaluation.json
│   └── report.json
│
├── src/
│   ├── config/
│   ├── evaluation/
│   │   ├── semantic.ts
│   │   ├── keypoints.ts
│   │   ├── intent.ts
│   │   ├── completeness.ts
│   │   ├── evaluator.ts
│   │   └── score.ts
│   │
│   ├── llm/
│   ├── report/
│   ├── utils/
│   ├── dataset.ts
│   ├── generator.ts
│   ├── index.ts
│   └── types.ts
│
├── package.json
└── README.md
```

---

# ⚙️ Evaluation Methodology

Each AI-generated response is evaluated using four independent metrics.

| Metric | Weight | Purpose |
|---------|--------|----------|
| Semantic Similarity | 30% | Measures similarity between generated and expected response |
| Key Point Coverage | 30% | Checks whether important business information is included |
| Intent Match | 20% | Verifies that the reply addresses the customer's request category |
| Completeness | 20% | Evaluates response structure (greeting, resolution, closing, next steps) |

Overall Score:

```
Overall Score =
30% Semantic +
30% Key Points +
20% Intent +
20% Completeness
```

---

# 📊 Evaluation Metrics

## 1. Semantic Similarity

A lightweight local similarity algorithm compares the expected response with the generated response.

Purpose:

- Detect textual similarity
- Reward similar wording
- Fast evaluation without additional API calls

---

## 2. Key Point Coverage

Each dataset entry contains required business information.

Example:

```
Refund Processed

3-5 Business Days

Offer Further Assistance
```

The evaluator checks whether these important points appear in the generated response.

---

## 3. Intent Match

Verifies that the generated response addresses the correct customer intent.

Example:

| Email Category | Expected Intent |
|---------------|----------------|
| Refund | Refund discussion |
| Shipping | Shipment update |
| Login | Password reset |
| Billing | Payment issue |

---

## 4. Completeness

A professional support response should include:

- Greeting
- Resolution
- Next Steps
- Closing

The completeness score rewards responses that follow this structure.

---

# 💡 Why Multiple Metrics?

A single similarity score cannot fully evaluate response quality.

For example:

Expected:

> Your refund has been processed.

Generated:

> We've successfully completed your reimbursement.

These replies are semantically equivalent but use different wording.

Using multiple evaluation metrics provides a more balanced assessment.

---

# 🛠 Technology Stack

- TypeScript
- Node.js
- Google Gemini API
- tsx
- dotenv

---

# ▶️ Running the Project

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Run

```bash
npm run dev
```

---

# 📂 Generated Files

## predictions.json

Contains AI-generated responses.

Example

```json
{
  "id": 1,
  "generatedReply": "Hi, Thank you for contacting us..."
}
```

---

## evaluation.json

Contains detailed evaluation scores.

Example

```json
{
  "id": 1,
  "semanticSimilarity": 82.5,
  "keyPointCoverage": 100,
  "intent": 100,
  "completeness": 100,
  "overall": 91.75,
  "grade": "Excellent"
}
```

---

## report.json

Contains summary statistics.

Example

```json
{
  "totalEmails": 3,
  "averageScore": 58.44,
  "highestScore": 67.98,
  "lowestScore": 45.25,
  "passed": 2,
  "failed": 1
}
```

---

# ⚖️ Design Tradeoffs

To keep the solution lightweight and suitable for a timed coding challenge:

- Used a local evaluation pipeline to minimize API usage.
- Chose deterministic heuristics for repeatable scoring.
- Kept evaluation modular so new metrics can be added easily.

This prioritizes simplicity, explainability, and fast execution.

---

# 🔮 Future Improvements

Given more time, I would enhance the system by:

- Using embedding-based semantic similarity instead of lexical matching.
- Adding LLM-based tone and empathy evaluation.
- Expanding the dataset with more email categories.
- Generating richer evaluation reports with detailed feedback.
- Building a simple web UI for interactive testing.

---

# 📌 Submission Notes

This project was built as part of the **Hiver AI Internship Challenge**.

The focus was on delivering a working end-to-end system with:

- AI response generation
- Modular evaluation pipeline
- Meaningful scoring methodology
- Clean and maintainable architecture