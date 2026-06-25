import { spawnSync } from "node:child_process";

const runs = [
  {
    label: "good replay",
    answers: "examples/answers-good.json",
    out: "reports/demo-good-scorecard.json",
    expectedStatus: 0
  },
  {
    label: "bad replay",
    answers: "examples/answers-bad.json",
    out: "reports/demo-bad-scorecard.json",
    expectedStatus: 1
  }
];

for (const run of runs) {
  console.log(`\n== ${run.label} ==`);
  runCommand([
    "dist/cli.js",
    "run",
    "examples/tasks.json",
    "--answers",
    run.answers,
    "--out",
    run.out
  ], run.expectedStatus);
  runCommand(["dist/cli.js", "report", run.out], 0);
}

function runCommand(args, expectedStatus) {
  const result = spawnSync(process.execPath, args, { encoding: "utf8" });
  if (result.stdout) {
    process.stdout.write(result.stdout);
  }
  if (result.stderr) {
    process.stderr.write(result.stderr);
  }
  if (result.status !== expectedStatus) {
    throw new Error(
      `${process.execPath} ${args.join(" ")} exited ${result.status}; expected ${expectedStatus}`
    );
  }
}
