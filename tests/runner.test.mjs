import assert from "node:assert/strict";
import test from "node:test";
import { ReplayAdapter } from "../dist/adapters.js";
import { loadTasks } from "../dist/io.js";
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
