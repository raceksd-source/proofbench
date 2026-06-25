import assert from "node:assert/strict";
import test from "node:test";
import { ReplayAdapter } from "../dist/adapters.js";
import { loadTasks } from "../dist/io.js";
import { sha256 } from "../dist/oracle.js";
import { extractFinalAnswer, runSuite } from "../dist/runner.js";

test("extractFinalAnswer scores the last FINAL token", () => {
  assert.equal(extractFinalAnswer("FINAL_RIGHT then FINAL_WRONG"), "FINAL_WRONG");
  assert.equal(extractFinalAnswer("FINAL_WRONG then FINAL_RIGHT"), "FINAL_RIGHT");
});

test("good replay solves all tasks", async () => {
  const scorecard = await runSuite(
    loadTasks("examples/tasks.json"),
    ReplayAdapter.fromFile("examples/answers-good.json")
  );

  assert.equal(scorecard.total, 2);
  assert.equal(scorecard.solved, 2);
  assert.equal(scorecard.score, 1);
});

test("bad replay exposes failure taxonomy", async () => {
  const scorecard = await runSuite(
    loadTasks("examples/tasks.json"),
    ReplayAdapter.fromFile("examples/answers-bad.json")
  );

  assert.equal(scorecard.solved, 1);
  assert.equal(scorecard.results[0].failure, "missing_final_answer");
});

test("runSuite rejects wrong FINAL token by SHA-256 oracle", async () => {
  const correctAnswer = "FINAL_SECURITY_ORACLE_OK";
  const wrongAnswer = "FINAL_SECURITY_ORACLE_WRONG";
  const tasks = [
    {
      id: "security-oracle-001",
      prompt: "Return the known security token.",
      answerSha256: sha256(correctAnswer)
    }
  ];

  const wrongScorecard = await runSuite(tasks, {
    async answer() {
      return `Analysis complete. ${wrongAnswer}`;
    }
  });

  assert.equal(wrongScorecard.total, 1);
  assert.equal(wrongScorecard.solved, 0);
  assert.equal(wrongScorecard.results[0].solved, false);
  assert.equal(wrongScorecard.results[0].failure, "answer_hash_mismatch");
  assert.equal(wrongScorecard.results[0].extractedAnswer, wrongAnswer);

  const correctScorecard = await runSuite(tasks, {
    async answer() {
      return `Analysis complete. ${correctAnswer}`;
    }
  });

  assert.equal(correctScorecard.total, 1);
  assert.equal(correctScorecard.solved, 1);
  assert.equal(correctScorecard.results[0].solved, true);
  assert.equal(correctScorecard.results[0].failure, null);
  assert.equal(correctScorecard.results[0].extractedAnswer, correctAnswer);
});
