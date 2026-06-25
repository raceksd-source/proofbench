import type { Scorecard } from "./types.js";

export function renderTextReport(scorecard: Scorecard): string {
  const pct = (scorecard.score * 100).toFixed(1);
  const lines = [
    "proofbench report",
    `runs: ${scorecard.total}`,
    `solved: ${scorecard.solved}`,
    `score: ${pct}%`
  ];
  for (const result of scorecard.results) {
    lines.push(
      `${result.solved ? "PASS" : "FAIL"} ${result.taskId} ${result.failure ?? ""}`.trim()
    );
  }
  return lines.join("\n");
}
