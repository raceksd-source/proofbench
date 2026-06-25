import { verifyAnswer } from "./oracle.js";
import type { AgentAdapter, RunResult, Scorecard, Task } from "./types.js";

export async function runSuite(tasks: Task[], adapter: AgentAdapter): Promise<Scorecard> {
  const results: RunResult[] = [];
  for (const task of tasks) {
    const raw = await adapter.answer(task);
    const answer = extractFinalAnswer(raw);
    if (answer === null) {
      results.push({
        taskId: task.id,
        solved: false,
        failure: "missing_final_answer",
        extractedAnswer: null
      });
      continue;
    }
    const solved = verifyAnswer(answer, task.answerSha256);
    results.push({
      taskId: task.id,
      solved,
      failure: solved ? null : "answer_hash_mismatch",
      extractedAnswer: answer
    });
  }
  const solved = results.filter((result) => result.solved).length;
  return {
    total: tasks.length,
    solved,
    score: tasks.length === 0 ? 0 : solved / tasks.length,
    results
  };
}

export function extractFinalAnswer(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) {
    return null;
  }
  const finalMatches = trimmed.match(/FINAL_[A-Z0-9_]+/g);
  return finalMatches ? finalMatches[finalMatches.length - 1] : null;
}
