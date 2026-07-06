import { loadDataset } from "./dataset";
import { generatePredictions } from "./generator";
import { evaluatePredictions } from "./evaluation/evaluator";
import { writeJson } from "./utils/file";
import { generateReport } from "./report/report";

async function main() {

  console.log("\n🚀 Hiver AI Email Response Evaluation\n");
  
  console.log("📂 Loading dataset...");

  const dataset = await loadDataset();

  console.log(`✅ Loaded ${dataset.length} emails\n`);

  console.log("🤖 Generating AI replies...");

  const predictions =
    await generatePredictions(dataset);

  await writeJson(
    "output/predictions.json",
    predictions
  );

  console.log("Evaluating responses...");

  const evaluation =
    evaluatePredictions(predictions);

  await writeJson(
    "output/evaluation.json",
    evaluation
  );
  const report =
    generateReport(evaluation);

await writeJson(
    "output/report.json",
    report
);

console.log(report);

}

main().catch(console.error);