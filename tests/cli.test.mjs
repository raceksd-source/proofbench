import assert from "node:assert/strict";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

test("CLI rejects an empty task suite", () => {
  const tmpDir = "tests/.tmp";
  mkdirSync(tmpDir, { recursive: true });
  const tasksPath = join(tmpDir, "empty-tasks.json");
  const outPath = join(tmpDir, "empty-scorecard.json");
  writeFileSync(tasksPath, "[]\n", "utf8");

  const result = spawnSync(
    process.execPath,
    ["dist/cli.js", "run", tasksPath, "--out", outPath],
    { encoding: "utf8" }
  );

  rmSync(tmpDir, { recursive: true, force: true });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /tasks file must contain at least one task/);
});
