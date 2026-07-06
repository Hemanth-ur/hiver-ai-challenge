import { readJson } from "./utils/file";
import { EmailExample } from "./types";

export async function loadDataset(): Promise<EmailExample[]> {
  return readJson<EmailExample[]>("data/emails.json");
}